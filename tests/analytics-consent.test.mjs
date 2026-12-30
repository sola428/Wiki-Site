import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as Vue from 'vue'
import { parse, compileScript } from '@vue/compiler-sfc'

const source = fs.readFileSync(new URL('../.vitepress/theme/AnalyticsConsent.vue', import.meta.url), 'utf8')
const { descriptor } = parse(source)
const compiled = compileScript(descriptor, { id: 'consent-test', inlineTemplate: true }).content
  .replace(/from (['"])vue\1/g, 'from ' + JSON.stringify(import.meta.resolve('vue')))
const Component = (await import('data:text/javascript;base64,' + Buffer.from(compiled).toString('base64'))).default

function consent(saved = 'unknown') {
  let choice = saved
  const listeners = new Set()
  return {
    enabled: true,
    getConsent: () => choice,
    trackPage() {},
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn) },
    setConsent(value) { choice = value; for (const fn of listeners) fn(value) }
  }
}
function mount(api, props = {}) {
  const renderer = Vue.createRenderer({
    createElement: tag => ({ tag, children: [], props: {} }),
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
    patchProp(node, key, _old, value) { node.props[key] = value },
    parentNode: node => node.parent,
    nextSibling: node => node.parent?.children[node.parent.children.indexOf(node) + 1] ?? null
  })
  const root = { children: [] }
  globalThis.window = { __wikiAnalytics: api }
  const app = renderer.createApp(Component, { privacyHref: '/wiki/privacy.html', ...props })
  app.mount(root)
  return { root, app }
}
function find(node, predicate) {
  if (predicate(node)) return node
  for (const child of node.children ?? []) { const found = find(child, predicate); if (found) return found }
}
const button = (root, text) => find(root, node => node.tag === 'button' && node.text === text)
const panel = root => find(root, node => node.tag === 'aside')

test('policy links work under a base path and the prompt leaves policy text unobstructed without consenting', async () => {
  const previous = globalThis.window, api = consent()
  const view = mount(api, { inline: true })
  try {
    await Vue.nextTick()
    assert.match(panel(view.root).props.class, /analytics-inline/)
    const link = find(view.root, node => node.tag === 'a' && node.text === 'プライバシーポリシー')
    assert.equal(link.props.href, '/wiki/privacy.html')
    assert.ok(button(view.root, '許可しない'))
    assert.equal(api.getConsent(), 'unknown')
  } finally { view.app.unmount(); globalThis.window = previous }
})

test('both choices remove the prompt and all controls from ordinary pages, including on return', async () => {
  const previous = globalThis.window
  try {
    for (const value of ['granted', 'denied']) {
      const api = consent()
      let view = mount(api)
      await Vue.nextTick()
      assert.ok(panel(view.root))
      assert.ok(!source.includes('暗記の回答・学習履歴'))
      button(view.root, value === 'granted' ? '許可する' : '許可しない').props.onClick()
      await Vue.nextTick()
      assert.equal(panel(view.root), undefined)
      assert.equal(api.getConsent(), value)
      assert.equal(find(view.root, node => node.tag === 'button'), undefined)
      view.app.unmount()
      for (const inline of [false, true]) {
        view = mount(consent(api.getConsent()), { inline })
        await Vue.nextTick()
        assert.equal(panel(view.root), undefined)
        assert.equal(find(view.root, node => node.tag === 'button'), undefined)
        view.app.unmount()
      }
    }
  } finally { globalThis.window = previous }
})
test('the privacy section allows initial choice, withdrawal and re-enabling without another popup', async () => {
  const previous = globalThis.window, api = consent()
  let view = mount(api, { settings: true })
  try {
    await Vue.nextTick()
    assert.equal(api.getConsent(), 'unknown')
    assert.match(panel(view.root).props.class, /analytics-inline/)
    assert.equal(find(view.root, node => node.tag === 'a'), undefined)
    assert.ok(button(view.root, '許可しない'))
    button(view.root, '許可する').props.onClick()
    await Vue.nextTick()
    assert.equal(api.getConsent(), 'granted')
    assert.match(panel(view.root).props.class, /is-granted/)
    assert.equal(button(view.root, '許可する'), undefined)
    button(view.root, '許可を取り消す').props.onClick()
    await Vue.nextTick()
    assert.equal(api.getConsent(), 'denied')
    assert.doesNotMatch(panel(view.root).props.class, /is-granted/)
    view.app.unmount()
    view = mount(api, { settings: true })
    await Vue.nextTick()
    assert.equal(button(view.root, '許可を取り消す'), undefined)
    button(view.root, '許可する').props.onClick()
    await Vue.nextTick()
    assert.equal(api.getConsent(), 'granted')
    assert.ok(button(view.root, '許可を取り消す'))
  } finally { view.app.unmount(); globalThis.window = previous }
})
test('a consent change outside the open panel closes it without prompting again', async () => {
  const previous = globalThis.window, api = consent()
  const view = mount(api)
  try {
    await Vue.nextTick()
    assert.ok(panel(view.root))
    api.setConsent('denied')
    await Vue.nextTick()
    assert.equal(panel(view.root), undefined)
  } finally { view.app.unmount(); globalThis.window = previous }
})
