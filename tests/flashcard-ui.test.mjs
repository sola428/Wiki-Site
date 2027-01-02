import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as Vue from 'vue'
import { parse, compileScript } from '@vue/compiler-sfc'
import { countsKey, loadCounts } from '../.vitepress/theme/flashcard-counts.mjs'
import { loadHistory, storageKey } from '../.vitepress/theme/flashcard-state.mjs'

const componentUrl = new URL('../.vitepress/theme/Flashcards.vue', import.meta.url)
const fixture = [{ path: 'deck.md', title: 'HTML単語帳', technology: 'HTML', purposes: ['Web制作'], cards: [1, 2].map(i => ({
  id: 'HTML-00' + i, level: 1, questionHtml: '問題' + i, answerHtml: '答え' + i, referenceHtml: '<p>補足 <a href="/reference.html">参照記事</a></p>', dependsOn: []
})) }]
const moduleUrl = source => 'data:text/javascript;base64,' + Buffer.from(source).toString('base64')
const mockData = moduleUrl('export const data = ' + JSON.stringify(fixture))
const mockVitePress = moduleUrl('export const useData = () => globalThis.__flashcardUiData; export const withBase = value => value')
async function compileComponent(componentUrl, testFixture = fixture) {
const { descriptor } = parse(fs.readFileSync(componentUrl, 'utf8'))
const compiled = compileScript(descriptor, { id: 'flashcard-ui-test', inlineTemplate: true }).content
  .replace(/from (['"])vue\1/g, 'from ' + JSON.stringify(import.meta.resolve('vue')))
  .replace(/from (['"])vitepress\1/g, 'from ' + JSON.stringify(mockVitePress))
  .replace(/from (['"])\.\.\/flashcards\.data\.js\1/g, 'from ' + JSON.stringify(moduleUrl('export const data = ' + JSON.stringify(testFixture))))
  .replace(/from (['"])(\.{1,2}\/[^'"]+)\1/g, (_all, _quote, relative) => 'from ' + JSON.stringify(new URL(relative, componentUrl).href))
return (await import(moduleUrl(compiled))).default

}
const Component = await compileComponent(componentUrl)
const LearnedComponent = await compileComponent(new URL('../.vitepress/theme/LearnedCards.vue', import.meta.url))

function find(node, predicate) {
  if (predicate(node)) return node
  for (const child of node.children ?? []) { const found = find(child, predicate); if (found) return found }
}
const hasClass = (node, name) => (node.props?.class ?? '').split(/\s+/).includes(name)
function mount(component = Component, initial = null, hash = '') {
  const previous = { window: globalThis.window, document: globalThis.document, data: globalThis.__flashcardUiData }
  const values = new Map(initial === null ? [] : [[storageKey, initial]]), listeners = new Map(), classes = new Set()
  const storage = { getItem: key => values.get(key) ?? null, setItem: (key, value) => values.set(key, value) }
  globalThis.window = {
    localStorage: storage, scrollTo() {}, confirm: () => true,
    location: {href:'https://example.com/deck.html'+hash, hash},
    history: {state:{}, replaceState(_state,_title,href) { const url = new URL(href); globalThis.window.location = {href:url.href,hash:url.hash} }},
    addEventListener: (name, fn) => listeners.set(name, fn),
    removeEventListener: (name, fn) => { if (listeners.get(name) === fn) listeners.delete(name) }
  }
  globalThis.document = { documentElement: { classList: {
    toggle: (name, enabled) => enabled ? classes.add(name) : classes.delete(name),
    remove: name => classes.delete(name)
  } } }
  globalThis.__flashcardUiData = { page: Vue.ref({ relativePath: 'deck.md' }) }
  const renderer = Vue.createRenderer({
    createElement(tag) {
      const node = { tag, children: [], props: {}, style: {}, addEventListener() {}, removeEventListener() {}, focus() {}, show() { this.open = true; this.modal = false }, showModal() { this.open = true; this.modal = true }, close() { this.open = false } }
      Object.defineProperty(node, 'options', { get: () => node.children.filter(child => child.tag === 'option') })
      return node
    },
    createText: text => ({ text }), createComment: text => ({ comment: text }),
    insert(node, parent, anchor) {
      if (node.parent) node.parent.children.splice(node.parent.children.indexOf(node), 1)
      node.parent = parent
      const index = parent.children.indexOf(anchor)
      parent.children.splice(index < 0 ? parent.children.length : index, 0, node)
    },
    remove(node) { if (node.parent) node.parent.children.splice(node.parent.children.indexOf(node), 1); node.parent = null },
    setText(node, text) { node.text = text },
    setElementText(node, text) { node.text = text; node.children = [] },
    patchProp(node, key, _old, value) { node.props[key] = value; if (key === 'value') node._value = value },
    parentNode: node => node.parent,
    nextSibling: node => node.parent?.children[node.parent.children.indexOf(node) + 1] ?? null
  })
  const root = { children: [] }, app = renderer.createApp(component)
  app.mount(root)
  let mounted = true
  return {
    root, values, storage, listeners, classes,
    byClass: name => find(root, node => hasClass(node, name)),
    press(key, extra = {}) {
      const event = { key, defaultPrevented: false, preventDefault() { this.defaultPrevented = true }, ...extra }
      listeners.get('keydown')?.(event)
      return event
    },
    unmount() { if (mounted) { app.unmount(); mounted = false } },
    dispose() {
      this.unmount()
      globalThis.window = previous.window; globalThis.document = previous.document; globalThis.__flashcardUiData = previous.data
    }
  }
}

test('card-only mode hides surrounding UI, retains the card controls, and restores without changing learning data', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    assert.equal(view.byClass('display-toggle').props['aria-pressed'], false)
    assert.equal(view.byClass('display-toggle').props['aria-label'], '周囲を隠す')
    assert.equal(view.byClass('display-hint').children[0].text, 'Esc')
    view.byClass('display-toggle').props.onClick()
    await Vue.nextTick()
    assert.equal(view.byClass('display-toggle'),undefined)
    assert(view.classes.has('wiki-card-only'))
    for (const name of ['study-settings', 'study-progress', 'position']) assert.equal(view.byClass(name).style.display, 'none', name)
    for (const name of ['question', 'question-controls']) assert.notEqual(view.byClass(name).style.display, 'none', name)
    assert.equal(view.byClass('prompt').props.innerHTML, '問題1')
    view.listeners.get('click')({target:{closest:()=>({})}})
    view.listeners.get('click')({target:{closest:()=>null},composedPath:()=>[{matches:()=>true}]})
    await Vue.nextTick()
    assert(view.classes.has('wiki-card-only'))
    const menuTarget = {closest: selector => /wiki-sidebar-trigger|VPSidebar/.test(selector) ? {matches:()=>false} : null}
    view.listeners.get('click')({target:menuTarget})
    assert.equal(view.press('ArrowRight', {target:menuTarget}).defaultPrevented, false)
    assert.equal(view.press('Escape', {target:menuTarget}).defaultPrevented, false)
    await Vue.nextTick()
    assert(view.classes.has('wiki-card-only'))
    assert.equal(view.values.size,0)
    view.listeners.get('click')({target:{closest:()=>null}})
    await Vue.nextTick()
    assert(!view.classes.has('wiki-card-only'))
    assert.notEqual(view.byClass('study-progress').style.display, 'none')
    assert.equal(view.byClass('prompt').props.innerHTML, '問題1')
    assert.equal(view.values.size, 0)
    view.byClass('display-toggle').props.onClick()
    await Vue.nextTick()
    assert(view.press('Escape').defaultPrevented)
    await Vue.nextTick()
    assert(!view.classes.has('wiki-card-only'))
    assert.equal(view.values.size,0)
  } finally { view.dispose() }
})

test('web shortcuts grade a card once, and cycle missed cards', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    assert(view.press('ArrowDown').defaultPrevented)
    await Vue.nextTick()
    assert(view.byClass('answer'))
    assert.equal(view.press('Enter').defaultPrevented, false)
    assert(view.press('ArrowRight').defaultPrevented)
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題2')
    assert.equal(view.byClass('answer'), undefined)
    view.press('ArrowRight')
    await Vue.nextTick()
    assert.equal(loadHistory(() => view.storage).history['HTML-002'], false)
    assert.equal(view.byClass('prompt').props.innerHTML, '問題1')
    assert.equal(view.byClass('answer'), undefined)
    assert.equal(loadHistory(() => view.storage).history['HTML-001'], false)
    view.press('ArrowUp')
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題2')
    view.press(' ')
    await Vue.nextTick()
    assert.equal(loadHistory(() => view.storage).history['HTML-002'], false)
    assert.equal(loadCounts(() => view.storage).counts['HTML-002'].known, 1)
  } finally { view.dispose() }
})


test('rating feedback lasts only while a rating pointer or shortcut key is held', async () => {
  const controlsDeck = structuredClone(fixture)
  controlsDeck[0].cards.push({ ...fixture[0].cards[0], id: 'HTML-003' })
  const view = mount(await compileComponent(componentUrl, controlsDeck))
  try {
    await Vue.nextTick()
    const known = () => find(view.root, node => node.tag === 'button' && node.props?.['aria-label'] === '覚えた')
    const unknown = () => find(view.root, node => node.tag === 'button' && node.props?.['aria-label'] === 'まだ覚えていないので次へ')
    known().props.onPointerdown({ button: 0 })
    await Vue.nextTick()
    assert(hasClass(known(), 'rating-pressed'))
    assert.deepEqual(loadHistory(() => view.storage).history, {})
    view.listeners.get('pointerup')()
    await Vue.nextTick()
    assert(!hasClass(known(), 'rating-pressed'))
    unknown().props.onPointerdown({ button: 0 })
    await Vue.nextTick()
    assert(hasClass(unknown(), 'rating-pressed'))
    view.listeners.get('pointercancel')()
    await Vue.nextTick()
    assert(!hasClass(unknown(), 'rating-pressed'))
    view.press(' ')
    await Vue.nextTick()
    assert(hasClass(known(), 'rating-pressed'))
    view.listeners.get('keyup')({ key: ' ' })
    await Vue.nextTick()
    assert(!hasClass(known(), 'rating-pressed'))
    view.press('ArrowRight')
    await Vue.nextTick()
    assert(hasClass(unknown(), 'rating-pressed'))
    view.listeners.get('blur')()
    await Vue.nextTick()
    assert(!hasClass(unknown(), 'rating-pressed'))
  } finally { view.dispose() }
})

test('input editing, other buttons, repeated keys, composition and modified shortcuts keep their native behavior', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    for (const extra of [
      { repeat: true }, { isComposing: true }, { ctrlKey: true }, { metaKey: true }, { altKey: true }, { shiftKey: true },
      { target: { isContentEditable: true } },
      { target: { closest: () => ({ matches: () => false }) } }
    ]) assert.equal(view.press('ArrowDown', extra).defaultPrevented, false)
    await Vue.nextTick()
    assert.equal(view.byClass('answer'), undefined)
    const questionTarget = { closest: () => ({ matches: () => true }) }
    assert(view.press('ArrowDown', { target: questionTarget }).defaultPrevented)
    await Vue.nextTick()
    assert(view.byClass('answer'))
  } finally { view.dispose() }
})

test('card-only grading remains usable and completion restores the full UI so the next set or reset stays reachable', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    view.byClass('display-toggle').props.onClick()
    await Vue.nextTick()
    for (let i = 0; i < 6; i++) {
      view.press('ArrowDown')
      await Vue.nextTick()
      view.press(' ')
      await Vue.nextTick()
      if (i === 0) assert(view.classes.has('wiki-card-only'))
    }
    assert(view.byClass('empty'))
    assert(!view.classes.has('wiki-card-only'))
    assert.notEqual(view.byClass('study-progress').style.display, 'none')
    assert.equal(view.byClass('reset'), undefined)
    assert.equal(view.byClass('counts-link').props.disabled, false)
  } finally { view.dispose() }
})

test('leaving the card page clears the site visibility class and unregisters keyboard shortcuts', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    view.byClass('display-toggle').props.onClick()
    await Vue.nextTick()
    assert(view.classes.has('wiki-card-only'))
    view.unmount()
    assert(!view.classes.has('wiki-card-only'))
    assert.equal(view.listeners.size, 0)
  } finally { view.dispose() }
})

test('both rating buttons are enabled before revealing and the keyboard guide remains available', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    const position = view.byClass('position')
    assert(position.children.includes(view.byClass('key-guide')))
    assert.equal(view.byClass('keyboard-guide').text, '← 戻る / ↓ またはクリックで答え / スペースで〇 / → 次へ')
    assert.equal(view.byClass('touch-guide').text, 'タップで答えを開閉 / 〇で覚えた / 左スワイプで次へ・右スワイプで戻る')
    for (const label of ['まだ覚えていないので次へ', '覚えた']) {
      assert.equal(view.byClass('answer'), undefined)
      const control = find(view.root, node => node.tag === 'button' && node.props?.['aria-label'] === label)
      assert.notEqual(control.props.disabled, true)
      control.props.onClick()
      await Vue.nextTick()
    }
    const history = loadHistory(() => view.storage).history
    assert.equal(history['HTML-001'], false)
    assert.equal(history['HTML-002'], false)
    assert.equal(loadCounts(() => view.storage).counts['HTML-002'].known, 1)
  } finally { view.dispose() }
})


test('ArrowUp on the first question does not jump to the final question', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    view.press('ArrowUp')
    await Vue.nextTick()
    assert.equal(view.byClass('question-number').text, '全2問中 1問目')
    assert.deepEqual(loadHistory(() => view.storage).history, {})
    view.press('ArrowRight')
    await Vue.nextTick()
    view.press('ArrowUp')
    await Vue.nextTick()
    view.press('ArrowUp')
    await Vue.nextTick()
    assert.equal(view.byClass('question-number').text, '全2問中 1問目')
    assert.deepEqual(loadHistory(() => view.storage).history, { 'HTML-001': false })
  } finally { view.dispose() }
})

test('ArrowUp goes to the previous card, hides its answer and keeps editing keys untouched', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    view.press('ArrowRight')
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題2')
    view.press('ArrowDown')
    await Vue.nextTick()
    assert(view.byClass('answer'))
    assert.equal(view.press('ArrowUp', { target: { closest: () => ({ matches: () => false }) } }).defaultPrevented, false)
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題2')
    assert(view.press('ArrowUp').defaultPrevented)
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題1')
    assert.equal(view.byClass('answer'), undefined)
    assert.equal(view.values.size, 2)
  } finally { view.dispose() }
})

test('web reset is only inside the counts panel', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    const actions = view.byClass('study-progress__actions')
    assert.equal(view.byClass('reset'), undefined)
    const link = view.byClass('learned-link')
    assert.equal(link.text, '覚えたリスト')
    assert.equal(link.tag, 'button')
    link.props.onClick()
    await Vue.nextTick()
    assert.equal(view.byClass('history-modal').open, true)
    assert(actions.children.indexOf(link) < actions.children.indexOf(view.byClass('counts-link')))
    view.byClass('modal-close').props.onClick()
    await Vue.nextTick()
    view.byClass('counts-link').props.onClick()
    await Vue.nextTick()
    assert(view.byClass('review-reset'))
    assert(view.byClass('review-confirm'))
  } finally { view.dispose() }
})

test('learned page displays only saved known cards and responds to history changes without writing history', async () => {
  const raw = JSON.stringify({ version: 1, cards: { 'HTML-001': true, 'HTML-002': false } })
  const view = mount(LearnedComponent, raw)
  try {
    await Vue.nextTick()
    assert.equal(view.byClass('learned-count').text, '覚えた問題 1 問')
    assert.equal(view.byClass('learned-question').props.innerHTML, '問題1')
    assert.equal(view.byClass('learned-answer').props.innerHTML, '答え1')
    assert.equal(view.values.get(storageKey), raw)
    view.values.set(storageKey, JSON.stringify({ version: 1, cards: {} }))
    view.listeners.get('storage')({ key: storageKey })
    await Vue.nextTick()
    assert.equal(view.byClass('learned-card'), undefined)
    assert(view.byClass('learned-empty'))
    view.unmount()
    assert.equal(view.listeners.size, 0)
  } finally { view.dispose() }
})

test('unreadable history shows a notice on the learned page and preserves the stored value', async () => {
  const view = mount(LearnedComponent, 'broken')
  try {
    await Vue.nextTick()
    assert(view.byClass('notice'))
    assert.equal(view.byClass('learned-card'), undefined)
    assert.equal(view.values.get(storageKey), 'broken')
  } finally { view.dispose() }
})

test('question numbers keep the original total and position across grading and restored history', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    assert.equal(view.byClass('question-number').text, '全2問中 1問目')
    view.press('ArrowRight')
    await Vue.nextTick()
    assert.equal(view.byClass('question-number').text, '全2問中 2問目')
    view.press('ArrowUp')
    await Vue.nextTick()
    view.press(' ')
    await Vue.nextTick()
    assert.equal(view.byClass('question-number').text, '全2問中 2問目')
    assert.equal(view.press('Enter').defaultPrevented, false)
    await Vue.nextTick()
    assert.equal(view.byClass('question-number').text, '全2問中 2問目')
  } finally { view.dispose() }
  const restored = mount(Component, JSON.stringify({ version: 1, cards: { 'HTML-001': true } }))
  try {
    await Vue.nextTick()
    assert.equal(restored.byClass('question-number').text, '全2問中 2問目')
  } finally { restored.dispose() }
})

test('controls stay Back, Known, Next even with a saved former order', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    const controls = () => view.byClass('question-controls').children.filter(node => node.tag === 'button')
    assert.deepEqual(controls().map(node => node.props['aria-label']), ['前の問題へ戻る', '覚えた', 'まだ覚えていないので次へ'])
    assert.equal(controls()[0].props.disabled, true)
    view.values.set('sw428.wiki.flashcards.controls-order.v2', 'reveal-known-unknown')
    view.listeners.get('storage')({ key: null })
    await Vue.nextTick()
    assert.deepEqual(controls().map(node => node.props['aria-label']), ['前の問題へ戻る', '覚えた', 'まだ覚えていないので次へ'])
    assert.equal(view.values.get('sw428.wiki.flashcards.controls-order.v2'), 'reveal-known-unknown')
    controls()[2].props.onClick()
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題2')
    assert.equal(controls()[0].props.disabled, false)
    view.press('ArrowLeft')
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題1')
    controls()[2].props.onClick()
    await Vue.nextTick()
    controls()[0].props.onClick()
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題1')
    assert.deepEqual(loadHistory(() => view.storage).history, { 'HTML-001': false })
  } finally { view.dispose() }
})

test('back restores the previous web question, saves the redo and works after completion', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    view.press(' ')
    await Vue.nextTick()
    assert.equal(view.byClass('question-number').text, '全2問中 2問目')
    assert(view.press('ArrowUp').defaultPrevented)
    await Vue.nextTick()
    assert.equal(view.byClass('question-number').text, '全2問中 1問目')
    assert.equal(loadHistory(() => view.storage).history['HTML-001'], false)
    assert.equal(view.byClass('answer'), undefined)
    for (let i = 0; i < 6; i++) { view.press(' '); await Vue.nextTick() }
    assert(view.byClass('empty'))
    assert(view.press('ArrowUp').defaultPrevented)
    await Vue.nextTick()
    assert.equal(view.byClass('question-number').text, '全2問中 2問目')
    assert.equal(loadHistory(() => view.storage).history['HTML-001'], true)
    assert.equal(loadHistory(() => view.storage).history['HTML-002'], false)
  } finally { view.dispose() }
})

test('right swipes restore learned questions from the card and the completion panel', async () => {
  const view = mount()
  const swipeRight = node => {
    const event = { pointerType: 'touch', pointerId: 1, clientX: 100, clientY: 100 }
    node.props.onPointerdownPassive(event)
    node.props.onPointerup({ ...event, clientX: 250 })
  }
  try {
    window.getSelection = () => null
    await Vue.nextTick()
    view.press(' ')
    await Vue.nextTick()
    swipeRight(view.byClass('swipe-area'))
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題1')
    assert.equal(loadHistory(() => view.storage).history['HTML-001'], false)
    for (let i = 0; i < 6; i++) { view.press(' '); await Vue.nextTick() }
    swipeRight(view.byClass('empty'))
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題2')
    assert.equal(loadHistory(() => view.storage).history['HTML-002'], false)
  } finally { view.dispose() }
})

const PhoneticComponent = await compileComponent(componentUrl, [
  {...fixture[0],cards:[fixture[0].cards[0], {...fixture[0].cards[1],answerHtml:'<p class="phonetic-reading">reading</p>'}]},
  {path:'js.md',title:'JavaScript',technology:'JavaScript',purposes:['Web制作'],cards:[{...fixture[0].cards[0],id:'JS-001'}]}
])

test('phonetic control is visible per technology, including its undecorated cards, and preserves the setting across subjects', async () => {
  const view=mount(PhoneticComponent)
  try {
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題1')
    assert.equal(view.byClass('phonetic-toggle').props['aria-pressed'], true)
    view.byClass('phonetic-toggle').props.onClick()
    await Vue.nextTick()
    view.byClass('technology-select').props.onChange({target:{value:'JavaScript'}})
    await Vue.nextTick()
    assert.equal(view.byClass('phonetic-toggle'), undefined)
    assert.equal(view.byClass('card-preferences'), undefined)
    view.byClass('technology-select').props.onChange({target:{value:'HTML'}})
    await Vue.nextTick()
    assert.equal(view.byClass('phonetic-toggle').props['aria-pressed'], false)
    view.press('ArrowRight')
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題2')
    assert.equal(view.byClass('phonetic-toggle').props['aria-pressed'], false)
  } finally {view.dispose()}
})

test('phonetic switch preserves its setting while preferences are hidden in card-only mode', async () => {
  const view = mount(PhoneticComponent)
  try {
    await Vue.nextTick()
    view.press('ArrowDown')
    await Vue.nextTick()
    const answer = view.byClass('answer')
    assert.equal(view.byClass('phonetic-toggle').props['aria-pressed'], true)
    view.byClass('phonetic-toggle').props.onClick()
    await Vue.nextTick()
    assert(hasClass(view.byClass('answer'), 'hide-phonetic'))
    assert.equal(view.byClass('answer'), answer)
    assert.equal(view.byClass('prompt').props.innerHTML, '問題1')
    assert.deepEqual(loadHistory(() => view.storage).history, {})
    assert.equal(view.values.get('sw428.wiki.flashcards.phonetic.v1'), 'off')
    view.byClass('display-toggle').props.onClick()
    await Vue.nextTick()
    assert.equal(view.byClass('card-preferences').style.display, 'none')
    assert.equal(view.byClass('phonetic-toggle').props['aria-pressed'], false)
    view.values.set('sw428.wiki.flashcards.phonetic.v1', 'on')
    view.listeners.get('storage')({ key: 'sw428.wiki.flashcards.phonetic.v1' })
    await Vue.nextTick()
    assert(!hasClass(view.byClass('answer'), 'hide-phonetic'))
  } finally { view.dispose() }
})

test('selecting question text does not flip it and normal clicks still flip', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    window.getSelection = () => ({ isCollapsed: false })
    view.byClass('question').props.onClick()
    await Vue.nextTick()
    assert.equal(view.byClass('answer'), undefined)
    assert.deepEqual(loadHistory(() => view.storage).history, {})
    window.getSelection = () => ({ isCollapsed: true })
    view.byClass('question').props.onClick()
    await Vue.nextTick()
    assert(view.byClass('answer'))
  } finally { view.dispose() }
})

test('start-question selector changes the displayed original number without writing learning history', async () => {
  const larger = structuredClone(fixture)
  larger[0].cards = Array.from({length:21}, (_,i)=>({...fixture[0].cards[0],id:'HTML-'+String(i+1).padStart(3,'0'),questionHtml:'問題'+(i+1)}))
  const view = mount(await compileComponent(componentUrl, larger))
  try {
    await Vue.nextTick()
    const selector = () => view.byClass('start-question')
    assert.deepEqual(selector().options.map(option=>option.props.value),[0,1,11,21])
    selector().props.onChange({ target: { value: '11' } })
    await Vue.nextTick()
    assert.equal(selector().props.value, 11)
    assert.equal(view.byClass('prompt').props.innerHTML, '問題11')
    assert.equal(view.byClass('question-number').text, '全21問中 11問目')
    assert.equal(view.values.size, 0)
    view.press('ArrowUp')
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題11')
    selector().props.onChange({ target: { value: '1' } })
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題1')
  } finally { view.dispose() }
  const known = mount(Component, JSON.stringify({ version: 1, cards: { 'HTML-001': true } }))
  try {
    await Vue.nextTick()
    known.byClass('start-question').props.onChange({ target: { value: '1' } })
    await Vue.nextTick()
    assert.equal(known.byClass('prompt').props.innerHTML, '問題2')
    assert.deepEqual(loadHistory(() => known.storage).history, { 'HTML-001': true })
  } finally { known.dispose() }
})

test('answer content belongs to the extended swipe area and preserves selection, links and vertical scrolling', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    window.getSelection = () => ({ isCollapsed: true })
    const swipe = async (dx, dy = 0, target = {}) => {
      const area = view.byClass('swipe-area')
      const event = { pointerType: 'touch', pointerId: 1, clientX: 200, clientY: 200, target }
      area.props.onPointerdownPassive(event)
      area.props.onPointerup({ ...event, clientX: 200 + dx, clientY: 200 + dy })
      await Vue.nextTick()
    }
    view.press('ArrowDown')
    await Vue.nextTick()
    let parent = view.byClass('answer')
    while (parent && !hasClass(parent, 'swipe-area')) parent = parent.parent
    assert.equal(parent, view.byClass('swipe-area'))
    assert.equal(view.byClass('references').parent, view.byClass('swipe-area'))
    await swipe(-120)
    assert.equal(view.byClass('prompt').props.innerHTML, '問題2')
    assert.equal(view.byClass('answer'), undefined)
    view.press('ArrowDown')
    await Vue.nextTick()
    await swipe(120)
    assert.equal(view.byClass('prompt').props.innerHTML, '問題1')
    view.press('ArrowDown')
    await Vue.nextTick()
    await swipe(-5, 140)
    assert.equal(view.byClass('prompt').props.innerHTML, '問題1')
    assert(view.byClass('answer'))
    await swipe(-120, 0, { closest: () => ({ matches: () => false }) })
    assert.equal(view.byClass('prompt').props.innerHTML, '問題1')
    window.getSelection = () => ({ isCollapsed: false })
    await swipe(-120)
    assert.equal(view.byClass('prompt').props.innerHTML, '問題1')
    assert.deepEqual(loadHistory(() => view.storage).history, {})
  } finally { view.dispose() }
})

test('inline term links keep native navigation without flipping or grading the question', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    window.getSelection = () => ({ isCollapsed: true })
    const question = view.byClass('question')
    assert.equal(question.tag, 'div')
    assert.equal(question.props.role, 'group')
    const link = { closest: selector => selector.split(',').map(part => part.trim()).includes('a') ? link : null, matches: () => false }
    question.props.onClick({ target: link })
    await Vue.nextTick()
    assert.equal(view.byClass('answer'), undefined)
    assert.equal(view.press('ArrowDown', { target: link }).defaultPrevented, false)
    assert.equal(view.press('Enter', { target: link }).defaultPrevented, false)
    assert.deepEqual(loadHistory(() => view.storage).history, {})
    question.props.onKeydown({ key: 'Enter', target: question, currentTarget: question, preventDefault() {} })
    await Vue.nextTick()
    assert(view.byClass('answer'))
    question.props.onClick({ target: link })
    await Vue.nextTick()
    assert(view.byClass('answer'))
  } finally { view.dispose() }
})

test('modal counts survive mastery reset, counts reset preserves mastery, and modal shortcuts do not grade', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    view.press(' ')
    await Vue.nextTick()
    const first = loadCounts(() => view.storage).counts
    assert.deepEqual(first['HTML-001'], {known:1,unknown:0})
    view.byClass('counts-link').props.onClick()
    await Vue.nextTick()
    assert.equal(view.byClass('history-modal').open, true)
    assert.equal(view.press('ArrowRight').defaultPrevented, false)
    assert.deepEqual(loadCounts(() => view.storage).counts, first)
    view.byClass('counts-reset').props.onClick()
    await Vue.nextTick()
    assert.deepEqual(loadCounts(() => view.storage).counts, {})
    assert.equal(loadHistory(() => view.storage).history['HTML-001'], false)
    view.byClass('modal-close').props.onClick()
    await Vue.nextTick()
    view.press('ArrowRight')
    await Vue.nextTick()
    const second = loadCounts(() => view.storage).counts
    view.byClass('counts-link').props.onClick()
    await Vue.nextTick()
    view.byClass('review-confirm').props.onClick()
    await Vue.nextTick()
    assert.deepEqual(loadCounts(() => view.storage).counts, second)
    assert.deepEqual(loadHistory(() => view.storage).history, {})
    view.byClass('learned-link').props.onClick()
    await Vue.nextTick()
    assert.equal(view.byClass('history-modal').open,true)
    assert.equal(view.byClass('remembered-card'), undefined)
  } finally {view.dispose()}
})
test('count storage updates restore an open count table without changing mastery', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    view.byClass('counts-link').props.onClick()
    await Vue.nextTick()
    view.values.set(countsKey, JSON.stringify({version:1,cards:{'HTML-002':{known:4,unknown:5}}}))
    view.listeners.get('storage')({key:countsKey})
    await Vue.nextTick()
    const table = view.byClass('counts-table')
    const second = find(table,node=>node.tag==='tbody').children.filter(node=>node.tag==='tr')[1]
    assert.deepEqual(second.children.filter(node=>node.tag==='td').map(node=>node.text),['4','5'])
    assert.deepEqual(loadHistory(() => view.storage).history,{})
  } finally {view.dispose()}
})

test('term links open a modal without navigating, grading or flipping, and closing cancels the pending load', async () => {
  const view = mount()
  const savedFetch = globalThis.fetch
  let signal
  try {
    await Vue.nextTick()
    window.location = {href:'https://example.com/deck.html'}
    globalThis.fetch = (_url,options) => { signal = options.signal; return new Promise(()=>{}) }
    const link = {href:'https://example.com/terms.html#itp-003',textContent:'パレート図',hasAttribute:()=>false}
    const event = {defaultPrevented:false,button:0,target:{closest:()=>link},preventDefault(){this.defaultPrevented=true}}
    const promise = view.byClass('flashcard').props.onClick(event)
    await Vue.nextTick()
    assert.equal(event.defaultPrevented,true)
    assert.equal(view.byClass('term-modal').open,true)
    assert.equal(view.press(' ').defaultPrevented,false)
    assert.equal(view.byClass('answer'),undefined)
    assert.deepEqual(loadHistory(()=>view.storage).history,{})
    assert.deepEqual(loadCounts(()=>view.storage).counts,{})
    view.byClass('term-close').props.onClick()
    await Vue.nextTick()
    assert.equal(signal.aborted,true)
    assert.equal(view.byClass('term-modal').open,false)
    assert.equal(view.byClass('prompt').props.innerHTML,'問題1')
  } finally { globalThis.fetch=savedFetch; view.dispose() }
})
test('failed term loads keep an article fallback and modified clicks retain native navigation', async () => {
  const view = mount(), savedFetch = globalThis.fetch
  try {
    await Vue.nextTick()
    window.location = {href:'https://example.com/deck.html'}
    globalThis.fetch = async()=>({ok:false})
    const link={href:'https://example.com/terms.html#itp-003',textContent:'パレート図',hasAttribute:()=>false}
    let prevented=false
    const event={button:0,target:{closest:()=>link},preventDefault(){prevented=true}}
    await view.byClass('flashcard').props.onClick({...event,ctrlKey:true})
    assert.equal(prevented,false)
    await view.byClass('flashcard').props.onClick(event)
    await Vue.nextTick()
    assert(prevented)
    const fallback=find(view.byClass('term-modal'),n=>n.tag==='a')
    assert.equal(fallback.props.href,link.href)
  } finally {globalThis.fetch=savedFetch;view.dispose()}
})

test('Space records one web success and cannot grade while editing, modified, held or in a modal', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    for (const extra of [{ repeat: true }, { isComposing: true }, { ctrlKey: true }, { metaKey: true }, { altKey: true }, { shiftKey: true }, { target: { isContentEditable: true } }, { target: { closest: () => ({ matches: () => false }) } }]) assert.equal(view.press(' ', extra).defaultPrevented, false)
    assert.deepEqual(loadHistory(() => view.storage).history, {})
    assert(view.press(' ').defaultPrevented)
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題2')
    assert.equal(view.byClass('answer'), undefined)
    assert.deepEqual(loadHistory(() => view.storage).history, { 'HTML-001': false })
    assert.deepEqual(loadCounts(() => view.storage).counts['HTML-001'], { known: 1, unknown: 0 })
    view.byClass('counts-link').props.onClick()
    await Vue.nextTick()
    assert.equal(view.press(' ').defaultPrevented, false)
    assert.equal(loadHistory(() => view.storage).history['HTML-002'], undefined)
  } finally { view.dispose() }
})

test('tapping a question opens the answer directly below and does not grade it', async () => {
  const view = mount()
  try {
    window.getSelection = () => ({ isCollapsed: true })
    await Vue.nextTick()
    const question = view.byClass('question')
    assert.equal(question.props['aria-expanded'], false)
    question.props.onClick()
    await Vue.nextTick()
    assert.equal(question.props['aria-expanded'], true)
    const answer = view.byClass('answer'), card = view.byClass('question-card')
    assert.equal(answer.parent, card)
    assert(card.children.indexOf(answer) > card.children.indexOf(question))
    assert(card.children.indexOf(answer) < card.children.indexOf(view.byClass('question-controls')))
    assert.equal(view.byClass('question-hint'), undefined)
    assert.deepEqual(loadHistory(() => view.storage).history, {})
    question.props.onClick()
    await Vue.nextTick()
    assert.equal(view.byClass('answer'), undefined)
  } finally { view.dispose() }
})


test('tapping the answer closes it without grading and preserves selection and links', async () => {
  const view = mount()
  try {
    window.getSelection = () => ({ isCollapsed: true })
    await Vue.nextTick()
    view.byClass('question').props.onClick()
    await Vue.nextTick()
    const answer = view.byClass('answer')
    window.getSelection = () => ({ isCollapsed: false })
    answer.props.onClick()
    await Vue.nextTick()
    assert.equal(view.byClass('answer'), answer)
    window.getSelection = () => ({ isCollapsed: true })
    answer.props.onClick({ target: { closest: selector => selector === 'a' ? {} : null } })
    await Vue.nextTick()
    assert.equal(view.byClass('answer'), answer)
    answer.props.onClick()
    await Vue.nextTick()
    assert.equal(view.byClass('answer'), undefined)
    view.byClass('question').props.onClick()
    await Vue.nextTick()
    assert(view.byClass('answer'))
    assert.deepEqual(loadHistory(() => view.storage).history, {})
    assert.equal(view.values.size, 0)
  } finally { view.dispose() }
})


const ClassifiedComponent = await compileComponent(componentUrl, [{...fixture[0],cards:[
  {...fixture[0].cards[0],practice:'recall'}, {...fixture[0].cards[1],practice:'predict'},
  {...fixture[0].cards[1],id:'HTML-003',questionHtml:'問題3',practice:null}
]}])

test('internal practice and chunk metadata remain hidden while all cards are available', async () => {
  const view = mount(ClassifiedComponent)
  try {
    await Vue.nextTick()
    assert.equal(view.byClass('study-settings__fields').children.filter(node => node.tag === 'label').length, 5)
    for (const name of ['practice-select','practice-label','chunk','dependencies']) assert.equal(view.byClass(name), undefined)
    for (const prompt of ['問題1','問題2','問題3']) {
      assert.equal(view.byClass('prompt').props.innerHTML, prompt)
      view.press('ArrowRight')
      await Vue.nextTick()
    }
    assert.deepEqual(loadHistory(() => view.storage).history, {'HTML-001':false,'HTML-002':false,'HTML-003':false})
  } finally { view.dispose() }
})

test('article card fragments open known cards read-only and return to the unchanged study queue', async () => {
  const saved = JSON.stringify({version:1,cards:{'HTML-001':true}})
  const view = mount(ClassifiedComponent,saved,'#html-001')
  try {
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML,'問題1')
    assert(view.byClass('review-note'))
    assert.equal(view.byClass('question-controls'),undefined)
    assert.equal(view.byClass('study-progress').style.display,'none')
    for (const key of [' ','ArrowRight','ArrowLeft']) assert.equal(view.press(key).defaultPrevented,false)
    assert(view.press('ArrowDown').defaultPrevented)
    await Vue.nextTick()
    assert.equal(view.byClass('answer')?.children[1]?.props.innerHTML,'答え1')
    assert.equal(view.values.get(storageKey),saved)
    assert.deepEqual(loadCounts(()=>view.storage).counts,{})
    view.byClass('finish-review').props.onClick()
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML,'問題2')
    assert.equal(view.byClass('review-note'),undefined)
    assert.equal(window.location.hash,'')
    assert.equal(view.values.get(storageKey),saved)
    assert.equal(view.byClass('answer'),undefined)
  } finally { view.dispose() }
})

test('hash changes validate the current deck and listeners are removed on unmount', async () => {
  const view = mount(ClassifiedComponent)
  try {
    await Vue.nextTick()
    window.location.hash='#HTML-002'
    view.listeners.get('hashchange')()
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML,'問題2')
    window.location.hash='#JS-001'
    view.listeners.get('hashchange')()
    await Vue.nextTick()
    assert.equal(view.byClass('review-note'),undefined)
    assert.match(view.byClass('notice').text,/この単語帳にありません/)
    assert.equal(view.byClass('prompt').props.innerHTML,'問題1')
    window.location.hash='#%ZZ'
    view.listeners.get('hashchange')()
    await Vue.nextTick()
    assert.equal(view.byClass('review-note'),undefined)
    assert.deepEqual(loadHistory(()=>view.storage).history,{})
    view.unmount()
    assert.equal(view.listeners.has('hashchange'),false)
    assert.equal(view.listeners.has('popstate'),false)
  } finally { view.dispose() }
})


const examPath = '08_暗記/資格試験/01_ITパスポート.md'
const UnifiedComponent = await compileComponent(componentUrl, [
  fixture[0],
  {path:'app.md',title:'TypeScript単語帳',technology:'TypeScript',purposes:['アプリ開発'],cards:[{...fixture[0].cards[0],id:'TS-001',questionHtml:'app'}]},
  {path:examPath,title:'ITパスポート単語帳',technology:'ITパスポート',purposes:['資格試験'],cards:[{...fixture[0].cards[0],id:'ITP-001',purposes:['資格試験'],questionHtml:'exam'}]},
  {path:'08_暗記/資格試験/02_基本情報.md',title:'基本情報単語帳',technology:'基本情報',purposes:['資格試験'],cards:[]}
])
test('every deck offers the same purposes and switches between web, apps and exams with history intact', async () => {
  for (const start of ['deck.md', examPath]) {
    const view = mount(UnifiedComponent)
    try {
      globalThis.__flashcardUiData.page.value.relativePath = start
      await Vue.nextTick()
      assert.deepEqual(view.byClass('purpose-select').options.map(option => option.props.value), ['Web制作','アプリ開発','資格勉強'])
      if(start === examPath) {
        assert.equal(view.byClass('purpose-select').props.value, '資格勉強')
        assert.equal(view.byClass('prompt').props.innerHTML, 'exam')
      }
      const choose = value => view.byClass('purpose-select').props.onChange({target:{value}})
      choose('Web制作')
      await Vue.nextTick()
      view.press(' ')
      await Vue.nextTick()
      choose('資格勉強')
      await Vue.nextTick()
      assert.deepEqual(view.byClass('technology-select').options.map(option => option.props.value), ['ITパスポート','基本情報'])
      assert.equal(view.byClass('prompt').props.innerHTML, 'exam')
      view.press('ArrowRight')
      await Vue.nextTick()
      view.byClass('technology-select').props.onChange({target:{value:'基本情報'}})
      await Vue.nextTick()
      assert(view.byClass('empty'))
      choose('アプリ開発')
      await Vue.nextTick()
      assert.equal(view.byClass('prompt').props.innerHTML, 'app')
      choose('Web制作')
      await Vue.nextTick()
      assert.equal(view.byClass('prompt').props.innerHTML, '問題2')
      assert.deepEqual(loadHistory(() => view.storage).history, {'HTML-001':false,'ITP-001':false})
      view.byClass('learned-link').props.onClick()
      await Vue.nextTick()
      assert.equal(view.byClass('remembered-card'), undefined)
    } finally { view.dispose() }
  }
})


test('learned and count panels stay below common navigation without making the entire page modal', async () => {
  const view=mount()
  try {
    await Vue.nextTick()
    for (const action of ['learned-link','counts-link']) {
      view.byClass(action).props.onClick()
      await Vue.nextTick()
      assert.equal(view.byClass('history-modal').open,true)
      assert.equal(view.byClass('history-modal').modal,false)
      assert.equal(view.byClass('flashcard__body').props.inert,true)
      assert(view.byClass('dialog-backdrop'))
      assert.equal(view.press('ArrowRight').defaultPrevented,false)
      assert(view.press('Escape').defaultPrevented)
      await Vue.nextTick()
      assert.equal(view.byClass('history-modal').open,false)
      assert.equal(view.byClass('flashcard__body').props.inert,false)
      assert.equal(view.byClass('dialog-backdrop'),undefined)
    }
    assert.equal(view.values.size,0)
  } finally {view.dispose()}
})

test('three marks remove each card for a pass, show completion and support undo', async () => {
  const view = mount()
  try {
    await Vue.nextTick()
    for (let pass = 1; pass <= 3; pass++) {
      for (let n = 1; n <= 2; n++) {
        assert.equal(view.byClass('prompt').props.innerHTML, '問題' + n)
        view.press(' ')
        await Vue.nextTick()
        assert(view.byClass('pass-result').text.includes(pass + '/3'))
        assert.equal(loadHistory(() => view.storage).history['HTML-00' + n], pass === 3)
      }
    }
    assert(view.byClass('empty'))
    view.press('ArrowUp')
    await Vue.nextTick()
    assert.equal(view.byClass('prompt').props.innerHTML, '問題2')
    assert.equal(loadHistory(() => view.storage).history['HTML-002'], false)
  } finally { view.dispose() }
})

test('exam cards keep partial marks after misses without adding Web records', async () => {
  const view = mount(UnifiedComponent)
  try {
    await Vue.nextTick()
    view.byClass('purpose-select').props.onChange({target:{value:'資格勉強'}})
    await Vue.nextTick()
    for (const [key, n] of [[' ',1],['ArrowRight',1],[' ',2],[' ',3]]) {
      view.press(key)
      await Vue.nextTick()
      assert(view.byClass('pass-result').text.includes(n + '/3'))
      assert.equal(loadHistory(() => view.storage).history['ITP-001'], n === 3)
    }
    assert(view.byClass('empty'))
    view.press('ArrowUp')
    await Vue.nextTick()
    assert(view.byClass('pass-score').text.includes('2/3'))
  } finally { view.dispose() }
})
