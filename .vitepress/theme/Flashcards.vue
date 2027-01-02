<script setup>
import { computed, nextTick, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as decks } from '../flashcards.data.js'
import { defaultSelection, listPurposes, listTechnologies, selectCards, cardId } from './flashcard-categories.mjs'
import { createStudy, loadHistory, saveHistory, storageKey } from './flashcard-state.mjs'
import { startQuestionOptions, batchSizeOptions, loadSettings, saveSettings, settingsKey, phoneticKey, loadPhonetic, savePhonetic } from './flashcard-settings.mjs'
import { learnedCards } from './flashcard-learned.mjs'
import { countsKey, loadCounts, saveCounts, recordRating, resetCounts } from './flashcard-counts.mjs'
import { explanationURL, extractExplanation } from './flashcard-explanations.mjs'
import { blocksSwipe, createSwipe } from './flashcard-swipe.mjs'

import { freshReview, subjectRound, missingCards, grade, resetReview, summarize } from './flashcard-review.mjs'
import { openJournal, reviewSignal } from './flashcard-journal.mjs'

const { page } = useData()
const deck = computed(() => decks.find(item => item.path === page.value.relativePath))
const selection = reactive({ ...defaultSelection(decks, page.value.relativePath), practice: 'all' })
const purposes = computed(() => listPurposes(decks))
const technologies = computed(() => listTechnologies(decks, selection.purpose))
const selectedCards = computed(() => selectCards(decks, selection))
const hasPhonetic = computed(() => selectedCards.value.some(card => card.answerHtml.includes('class="phonetic-reading"')))
const study = reactive(createStudy(selectedCards.value))
const reviewId = ref(null), reviewNotice = ref('')
const reviewCard = computed(() => deck.value?.cards.find(card => card.id === reviewId.value) || null)
const activeCard = computed(() => reviewCard.value || study.current)
function openLinkedCard() {
  let id = ''
  try { id = decodeURIComponent(window.location?.hash || '').replace(/^#/, '').toUpperCase() } catch {}
  const target = cardId.test(id) ? deck.value?.cards.find(card => card.id === id) : null
  reviewId.value = target?.id || null
  reviewNotice.value = cardId.test(id) && !target ? 'リンク先の問題はこの単語帳にありません。通常の学習を表示しています。' : ''
  study.revealed = false
  swipe.cancel()
}
function finishReview() {
  reviewId.value = null
  study.revealed = false
  if (window.location?.href && window.history?.replaceState) {
    const url = new URL(window.location.href)
    url.hash = ''
    window.history.replaceState(window.history.state, '', url.href)
  }
  focusQuestion()
}
function choosePurpose(value) {
  finishReview()
  selection.purpose = value
  selection.technology = listTechnologies(decks, value)[0] || ''
  selection.level = 'all'
}
function chooseTechnology(value) { finishReview(); selection.technology = value; selection.level = 'all' }
const notice = ref(''), settingsNotice = ref(''), ready = ref(false), question = ref()
const batchSizes = computed(() => batchSizeOptions(selectedCards.value.length, study.batchSize))
const starts = computed(() => startQuestionOptions(selectedCards.value.length))
const counts = ref({}), countsNotice = ref(''), modal = ref(''), dialog = ref()
const termDialog = ref(), term = ref(null)
const web = computed(() => selection.purpose === 'Web制作')
const groups = Object.fromEntries(listTechnologies(decks, 'Web制作').map(technology => [
  technology, selectCards(decks, { purpose: 'Web制作', technology }).map(c => c.id)
]))
const webCards = decks.flatMap(d => d.cards).filter(c => Object.values(groups).some(ids => ids.includes(c.id)))
const review = ref(freshReview())
const events = ref([]), range = ref('subject'), round = ref(0), logPage = ref(0)
const archiveError = ref(''), resetAll = ref(false)
const scope = computed(() => range.value === 'subject' ? selection.technology : '')
const currentRound = computed(() => scope.value ? subjectRound(review.value, scope.value) : review.value.round)
const summary = computed(() => summarize(events.value, scope.value, round.value))
const displayed = computed(() => web.value && range.value === 'web' ? webCards : selectedCards.value)
const displayedCounts = computed(() => web.value && range.value !== 'counts' ? summary.value.counts : counts.value)
const feedback = ref('')
const extraKey = 'sw428.wiki.flashcards.other-passes.v1'
const extraReview = ref(freshReview())
function restoreExtra() {
  try {
    const saved = JSON.parse(window.localStorage.getItem(extraKey) || '{}')
    extraReview.value.cards = Object.fromEntries(Object.entries(saved).filter(([id, item]) =>
      cardId.test(id) && Number.isInteger(item?.hits) && item.hits > 0 && item.hits < 3))
  } catch { notice.value = '途中の○の数を読み込めませんでした。' }
}
function saveExtra() {
  persistCounts()
  persist()
  try { window.localStorage.setItem(extraKey, JSON.stringify(extraReview.value.cards)) }
  catch { notice.value = '途中の○の数を保存できませんでした。' }
}
function hitsFor(card) {
  return study.history[card.id] ? 3 : Math.min(3, study.review?.cards[card.id]?.hits || 0)
}
const clockText = ms => new Date(ms).toLocaleString('ja-JP')
function cardStatus(card) {
  const m = study.review?.cards[card.id]
  const missing = missingCards(card, study.history)
  if (missing.length) return '未解放 · 必要なカード ' + missing.join('、')
  if (!m) return study.history[card.id] ? '習得済み（引継ぎ）' : '未回答'
  return hitsFor(card) === 3 ? '★ クリア 3/3' : '○ ' + hitsFor(card) + '/3'
}
let journal, pending = Promise.resolve(), disposed = false, failed = false
let started = null, opened = false, duration = null, stamp = 0
function invalidateTiming() { stamp++; started = null }
function startTiming() {
  invalidateTiming()
  opened = false
  duration = null
  const n = stamp
  if (!study.review || !study.current || reviewCard.value || modal.value || term.value) return
  window.requestAnimationFrame?.(() => {
    if (stamp === n && !document.hidden) started = performance.now()
  })
}
function measured() { return started == null ? null : Math.max(0, performance.now() - started) }
watch(() => study.revealed, value => {
  if (value && !opened) { opened = true; duration = measured() }
}, { flush: 'sync' })
watch([activeCard, ready, web], startTiming, { flush: 'post' })
watch([modal, term], invalidateTiming, { flush: 'sync' })
function loadStudy(cards = selectedCards.value) {
  feedback.value = ''
  study.review = web.value ? review.value : extraReview.value
  study.setCards(cards)
}
function restoreReview(saved) {
  if (saved) {
    review.value = saved
    for (const [id, known] of Object.entries(saved.mastery || {})) {
      if (known == null) delete study.history[id]
      else study.history[id] = known
    }
  }
  feedback.value = ''
  study.review = web.value ? review.value : extraReview.value
  study.startBatch()
}
function reportStorageError() {
  failed = true
  archiveError.value = '復習履歴を保存できません。ほかのタブや空き容量を確認して開き直してください。'
}
async function syncReview() {
  if (!journal || disposed) return
  const saved = await journal.read()
  if (!saved || disposed || saved.version <= review.value.version) return
  restoreCounts()
  restore()
  restoreReview(saved)
  if (modal.value === 'counts') events.value = await journal.all()
}
function commit(event, ids) {
  const state = review.value
  event.seq = ++state.version
  state.mastery ||= {}
  for (const id of ids) state.mastery[id] = study.history[id] ?? null
  if (!journal || failed) {
    events.value.push(event)
    persistCounts()
    persist()
    return
  }
  const snapshot = JSON.parse(JSON.stringify(state))
  const record = JSON.parse(JSON.stringify(event))
  pending = pending.then(async () => {
    if (failed) return
    await journal.append(snapshot, record)
    persistCounts()
    persist()
    try { window.localStorage.setItem(reviewSignal, String(record.seq)) } catch {}
  }).catch(reportStorageError)
}
async function openRecords() {
  resetAll.value = false
  range.value = 'counts'
  round.value = 0
  logPage.value = 0
  if (journal && !failed) {
    try { await pending; events.value = await journal.all() } catch { reportStorageError() }
  }
}
function changeRange(value) {
  range.value = value
  round.value = currentRound.value
  logPage.value = 0
}
function saveFile() {
  const file = new Blob([JSON.stringify({ version: 1, state: review.value, events: events.value })], { type: 'application/json' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(file)
  link.download = 'Web制作_復習履歴.json'
  link.click()
  setTimeout(() => URL.revokeObjectURL(link.href), 30000)
}
function rate(value) {
  const id = study.current?.id
  if (!id || !ready.value || !study.review || reviewCard.value || (web.value && failed)) return
  const state = study.review
  const previous = state.cards[id]
  const entry = { id, ok: value, previous, position: study.queue.indexOf(id), wasKnown: study.history[id] === true, seq: state.version + 1 }
  const event = grade(state, id, selection.technology, value, { revealed: opened, ms: opened ? duration : measured() })
  study.visited.push(entry)
  study.history[id] = state.cards[id].hits >= 3
  counts.value = recordRating(counts.value, id, value)
  if (web.value) commit(event, [id])
  else {
    if (event.hits === 3 || !event.hits) delete state.cards[id]
    saveExtra()
  }
  feedback.value = value
    ? id + (event.hits === 3 ? '　○ 3/3　クリア！' : '　○ ' + event.hits + '/3　残りを終えると次の周です。')
    : id + '　×　○ ' + event.hits + '/3 のまま、もう一度挑戦できます。'
  const next = study.order[study.index + 1]
  if (value) {
    // Remove even the last card before filling the next pass.
    study.queue = study.queue.filter(key => key !== id)
    study.batchIds = study.batchIds.filter(key => key !== id)
    study.refreshReview(next)
  } else {
    study.queue = [...study.queue.filter(key => key !== id), id]
    study.batchIds = study.batchSize ? study.queue.slice(0, study.batchSize) : [...study.queue]
    study.index = 0
    study.reconcile(next)
  }
  startTiming()
  focusQuestion()
}
function backRating() {
  feedback.value = ''
  const last = study.visited.pop()
  if (!last) {
    if (study.index > 0) { study.index--; study.revealed = false }
    return
  }
  if (last.seq) {
    const state = study.review
    if (last.previous) state.cards[last.id] = last.previous
    else delete state.cards[last.id]
    state.answers--
    study.history[last.id] = last.wasKnown
    const item = counts.value[last.id]
    const field = last.ok ? 'known' : 'unknown'
    if (item?.[field]) item[field]--
    if (!web.value) saveExtra()
    else commit({ op: 'undo', target: last.seq, at: Date.now() }, [last.id])
  }
  if (last.position >= 0) {
    study.queue = study.queue.filter(key => key !== last.id)
    study.queue.splice(last.position, 0, last.id)
    study.batchIds = study.batchSize ? study.queue.slice(0, study.batchSize) : [...study.queue]
  }
  study.refreshReview(last.id, true)
  startTiming()
}
function resetWeb() {
  const subject = resetAll.value ? '' : selection.technology
  const label = subject || 'Web制作の全分野'
  if (failed || !window.confirm(label + 'の一巡を終了し、○の数・解放状態を初期化しますか？ 過去の回答と回数表の集計は残ります。')) return
  const event = resetReview(review.value, study.history, groups, subject)
  commit(event, subject ? groups[subject] : Object.values(groups).flat())
  feedback.value = ''
  study.startBatch()
  closeModal()
  focusQuestion()
}
function visibilityChanged() { invalidateTiming() }


let termRequest
async function showExplanation(event) {
  if (event.defaultPrevented || event.button > 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
  const link = event.target?.closest?.('a[href]')
  if (!link || link.hasAttribute('download') || (link.target && link.target !== '_self')) return
  const url = explanationURL(link.href, window.location.href, withBase('/'))
  if (!url) return
  event.preventDefault()
  swipe.cancel()
  termRequest?.abort()
  const request = new AbortController()
  termRequest = request
  term.value = { title: link.textContent.trim(), href: url.href, loading: true, html: '', error: false }
  if (!termDialog.value.open) termDialog.value.show()
  try {
    const response = await fetch(url.href.split('#')[0], { signal: request.signal, mode: 'same-origin', credentials: 'same-origin' })
    if (!response.ok) throw new Error('Explanation unavailable')
    const result = extractExplanation(await response.text(), url)
    if (!request.signal.aborted) term.value = { ...term.value, ...result, loading: false }
  } catch (error) {
    if (!request.signal.aborted) term.value = { ...term.value, loading: false, error: true }
  }
}
function termClosed() { termRequest?.abort(); term.value = null }
function closeTerm() { termDialog.value.close(); termClosed() }
const remembered = computed(() => learnedCards(decks, study.history))
function openModal(kind) { if (kind === 'counts' && web.value) openRecords(); modal.value = kind; swipe.cancel(); dialog.value?.show() }
function closeModal() { dialog.value?.close(); modal.value = '' }
function closeActiveDialog() { if (term.value) closeTerm(); else closeModal() }
function restoreCounts() {
  const result = loadCounts(() => window.localStorage)
  counts.value = result.counts
  countsNotice.value = result.error ? '回数を読み込めませんでした。この画面では0回から記録します。' : ''
}
function persistCounts() {
  countsNotice.value = saveCounts(() => window.localStorage, counts.value) ? ''
    : '回数を保存できません。この画面を開いている間は記録を続けられます。'
}
function clearCounts() {
  if (!window.confirm('選択範囲の○・×の回数だけをリセットしますか？ 覚えた状態は変わりません。')) return
  counts.value = resetCounts(counts.value, selectedCards.value)
  persistCounts()
}
const cardOnly = ref(false)
const pressedRating = ref('')
function clearRatingPress() { pressedRating.value = '' }
function releaseRatingKey(event) { if (event.key === ' ' || event.key === 'ArrowRight') clearRatingPress() }
function flipQuestion(event) {
  if (event?.target?.closest?.('a')) return
  if (window.getSelection()?.isCollapsed === false) return
  study.revealed = !study.revealed
}
const phonetic = ref(true)
function togglePhonetic() {
  phonetic.value = !phonetic.value
  swipe.cancel()
  if (!savePhonetic(() => window.localStorage, phonetic.value)) settingsNotice.value = '音韻符号化の表示設定を保存できません。この画面では変更した設定を使えます。'
}
const swipe = createSwipe()
function toggleCardOnly() {
  cardOnly.value = !cardOnly.value
  swipe.cancel()
  nextTick(() => window.scrollTo({ top: 0 }))
}
function restoreSurroundings(event) {
  const insideInteractiveArea = event.target?.closest?.('.swipe-area, dialog, .wiki-sidebar-trigger, .VPSidebar, .wiki-sidebar-backdrop')
    || event.composedPath?.().some(element => element?.matches?.('.swipe-area, dialog, .wiki-sidebar-trigger, .VPSidebar, .wiki-sidebar-backdrop'))
  if (!cardOnly.value || event.defaultPrevented || insideInteractiveArea) return
  toggleCardOnly()
  focusQuestion()
}
watch(cardOnly, value => document.documentElement.classList.toggle('wiki-card-only', value), { flush: 'sync' })
watch([() => study.current, notice, settingsNotice], ([card, warning, settingsWarning]) => {
  if (!card || warning || settingsWarning) cardOnly.value = false
})
const questionNumber = computed(() => selectedCards.value.findIndex(card => card.id === study.current?.id) + 1)
watch(() => page.value.relativePath, () => { Object.assign(selection, defaultSelection(decks, page.value.relativePath), { practice: 'all' }); if (ready.value) openLinkedCard() })
watch(selectedCards, cards => { swipe.cancel(); loadStudy(cards) })
function restore() {
  const result = loadHistory(() => window.localStorage)
  study.restore(result.history)
  if (result.error) notice.value = '保存した履歴を読み込めませんでした。この画面では未回答から始めます。'
}
function persist() {
  notice.value = saveHistory(() => window.localStorage, study.history) ? ''
    : 'このブラウザに履歴を保存できません。この画面を開いている間は学習を続けられます。'
}
function focusQuestion() { nextTick(() => question.value?.focus({ preventScroll: true })) }
function restoreSettings() {
  const result = loadSettings(() => window.localStorage)
  study.setBatchSize(result.batchSize)
  settingsNotice.value = result.error ? '問題数の設定を読み込めなかったため、10問ずつに戻しました。' : ''
}
function changeBatchSize(value) {
  if (!study.setBatchSize(value)) return
  swipe.cancel()
  settingsNotice.value = saveSettings(() => window.localStorage, value) ? ''
    : '問題数の設定を保存できません。この画面では変更した設定を使えます。'
}
function changeStartQuestion(value) {
  if (study.setStartQuestion(value)) swipe.cancel()
}
function move(step) {
  if (step < 0) return backRating()
  if (study.move(step)) persist()
}
function startNextBatch() { feedback.value = ''; study.nextBatch(); focusQuestion() }
function beginSwipe(event) {
  if (reviewCard.value) { swipe.cancel(); return }
  const blocked = blocksSwipe(event.target)
  swipe.begin(event, blocked)
  if (!blocked && event.isPrimary !== false && ['touch', 'pen'].includes(event.pointerType)) event.target?.setPointerCapture?.(event.pointerId)
}
function endSwipe(event) {
  if (reviewCard.value) { swipe.cancel(); return }
  if (window.getSelection()?.isCollapsed === false) { swipe.cancel(); return }
  const step = swipe.end(event)
  if (!step || (!study.current && !(step < 0 && study.canGoBack))) return
  if (event.cancelable) event.preventDefault()
  move(step)
}
function blockSwipeClick(event) {
  if (event.detail === 0 || !swipe.consumeClick()) return
  event.preventDefault()
  event.stopPropagation()
}
function reset() {
  if (window.confirm('この選択範囲の学習履歴をリセットして、覚えた問題も再出題しますか？')) {
    for (const card of study.cards) delete extraReview.value.cards[card.id]
    feedback.value = ''
    study.reset()
    saveExtra()
    focusQuestion()
  }
}
function keyboard(event) {
  if (event.defaultPrevented || event.repeat || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
  if (modal.value || term.value) {
    if (event.key === 'Escape') { event.preventDefault(); closeActiveDialog() }
    return
  }
  if (!ready.value || (!activeCard.value && !(['ArrowUp', 'ArrowLeft'].includes(event.key) && study.canGoBack))) return
  const control = event.target?.closest?.('a, button, input, select, textarea, [contenteditable], [role="textbox"], .VPSidebar')
  if (event.target?.isContentEditable || (control && !control.matches('.question, .question-controls button'))) return
  if (event.key === 'Escape' && cardOnly.value) { event.preventDefault(); toggleCardOnly(); focusQuestion(); return }
  if (reviewCard.value && event.key !== 'ArrowDown') return
  if (!['ArrowLeft', 'ArrowRight', 'ArrowDown', ' ', 'ArrowUp'].includes(event.key)) return
  event.preventDefault()
  swipe.cancel()
  if (event.key === 'ArrowDown') study.revealed = !study.revealed
  else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') { move(-1); focusQuestion() }
  else { pressedRating.value = event.key === ' ' ? 'known' : 'unknown'; rate(event.key === ' ') }
}
function storageChanged(event) {
  if (event.key === extraKey || event.key === null) {
    restoreExtra()
    if (!web.value) study.startBatch()
  }
  if (event.key === reviewSignal) { pending.then(syncReview).catch(reportStorageError); return }
  if (event.key === countsKey || event.key === null) restoreCounts()
  if (event.key === phoneticKey || event.key === null) phonetic.value = loadPhonetic(() => window.localStorage)
  if (event.key === settingsKey || event.key === null) restoreSettings()
  if (event.key === storageKey || event.key === null) restore()
}
onMounted(async () => {
  phonetic.value = loadPhonetic(() => window.localStorage)
  restoreSettings()
  restoreExtra()
  restore()
  restoreCounts()
  if (window.indexedDB) {
    try {
      journal = await openJournal(window.indexedDB)
      const saved = await journal.read()
      if (disposed) { journal.close(); return }
      restoreReview(saved)
    } catch { journal = null }
  }
  if (disposed) return
  if (!journal) {
    archiveError.value = '一巡の記録はこの画面を開いている間だけ有効です。ブラウザの保存設定を確認してください。'
    restoreReview()
  }
  ready.value = true
  openLinkedCard()
  window.addEventListener('blur', invalidateTiming)
  document.addEventListener?.('visibilitychange', visibilityChanged)
  window.addEventListener('hashchange', openLinkedCard); window.addEventListener('popstate', openLinkedCard); window.addEventListener('storage', storageChanged); window.addEventListener('keydown', keyboard); window.addEventListener('click', restoreSurroundings); window.addEventListener('keyup', releaseRatingKey); window.addEventListener('pointerup', clearRatingPress); window.addEventListener('pointercancel', clearRatingPress); window.addEventListener('blur', clearRatingPress) })
onUnmounted(() => {
  disposed = true
  invalidateTiming()
  window.removeEventListener('blur', invalidateTiming)
  document.removeEventListener?.('visibilitychange', visibilityChanged)
  pending.finally(() => journal?.close())
  termRequest?.abort()
  window.removeEventListener('hashchange', openLinkedCard)
  window.removeEventListener('popstate', openLinkedCard)
  window.removeEventListener('storage', storageChanged)
  window.removeEventListener('keydown', keyboard)
  window.removeEventListener('click', restoreSurroundings)
  window.removeEventListener('keyup', releaseRatingKey)
  window.removeEventListener('pointerup', clearRatingPress)
  window.removeEventListener('pointercancel', clearRatingPress)
  window.removeEventListener('blur', clearRatingPress)
  document.documentElement.classList.remove('wiki-card-only')
})
</script>

<template>
  <section class="flashcard" :class="{ 'card-only': cardOnly }" aria-labelledby="flashcard-title" @click="showExplanation">
    <div class="card-anchors" aria-hidden="true"><span v-for="card in deck?.cards || []" :id="card.id.toLowerCase()" :key="card.id" /></div>
    <header v-show="!cardOnly" class="flashcard__heading">
      <h1 id="flashcard-title">{{ selection.technology ? selection.technology + '単語帳' : '暗記カード' }}</h1>
    </header>
    <div class="flashcard__body" :inert="Boolean(modal || term)">
      <section v-show="!cardOnly && !reviewCard" class="study-settings" aria-labelledby="study-settings-title">
        <h2 id="study-settings-title" class="block-title">学習設定</h2>
        <fieldset class="study-settings__fields" :disabled="!ready" aria-labelledby="study-settings-title">
          <label>用途
            <select class="purpose-select" :value="selection.purpose" @change="choosePurpose($event.target.value)">
              <option v-for="purpose in purposes" :key="purpose" :value="purpose">{{ purpose }}</option>
            </select>
          </label>
          <label>技術分野
            <select class="technology-select" :value="selection.technology" :disabled="!technologies.length" @change="chooseTechnology($event.target.value)">
              <option v-if="!technologies.length" value="">準備中</option>
              <option v-for="technology in technologies" :key="technology" :value="technology">{{ technology }}</option>
            </select>
          </label>
          <label>出題数
            <select :value="study.batchSize" @change="changeBatchSize(Number($event.target.value))">
              <option v-for="count in batchSizes" :key="count" :value="count">{{ count }}問</option>
              <option :value="0">未習得の全問</option>
            </select>
          </label>
          <label>開始する問題
            <select class="start-question" :value="study.startQuestion" :disabled="!selectedCards.length" @change="changeStartQuestion(Number($event.target.value))">
              <option :value="0">指定なし</option>
              <option v-for="number in starts" :key="number" :value="number">問題{{ number }}</option>
            </select>
          </label>
          <label class="random-order"><input type="checkbox" :checked="study.shuffled" @change="study.setRandom($event.target.checked)">ランダム順</label>
        </fieldset>
      </section>
      <section v-show="!cardOnly && !reviewCard" class="study-progress" aria-labelledby="study-progress-title" aria-live="polite">
        <h2 id="study-progress-title" class="block-title">学習進捗</h2>
        <div class="study-progress__actions">
          <button type="button" class="learned-link" :disabled="!ready" @click="openModal('learned')">覚えたリスト</button>
          <button type="button" class="counts-link" :disabled="!ready" @click="openModal('counts')">回数表</button>
          <button type="button" v-if="!web" class="reset" :disabled="!ready || !study.cards.length" @click="reset">リセット</button>
        </div>
        <p class="study-progress__position" v-if="study.order.length"><strong>{{ study.index + 1 }} / {{ study.order.length }}問</strong></p>
        <p class="study-progress__position" v-else>{{ study.cards.length ? (study.remainingCount ? '未解放' : '完了') : '準備中' }}</p>
        <p class="study-progress__mastery">習得率 {{ study.percent }}%・覚えた {{ study.knownCount }}問</p>
        <progress class="study-progress__bar" :value="study.knownCount" :max="study.cards.length || 1" aria-label="選択範囲の習得率" />
      </section>
      <p v-show="!cardOnly && !reviewCard" class="pass-help">「覚えた」で○が1つ付き、そのカードは今の周から外れます。残りを終えると次の周へ。×でも○は減りません。合計3回でクリアです。</p>
      <p v-if="feedback && !reviewCard" class="pass-result" role="status">{{ feedback }}</p>
      <p v-if="reviewNotice" class="notice" role="status">{{ reviewNotice }}</p>
      <p v-if="reviewCard" class="review-note" role="status">{{ reviewCard.id }}を確認しています。学習履歴は変更しません。<button type="button" class="finish-review" @click="finishReview">通常の学習へ戻る</button></p>
      <p v-show="!cardOnly" v-if="settingsNotice" class="notice" role="status">{{ settingsNotice }}</p>
      <p v-if="!ready" class="loading" role="status">学習履歴を読み込んでいます。</p>
      <template v-else-if="activeCard">
        <div v-show="!cardOnly && !reviewCard" class="position"><span class="key-guide"><span class="keyboard-guide">← 戻る / ↓ またはクリックで答え / スペースで〇 / → 次へ</span><span class="touch-guide">タップで答えを開閉 / 〇で覚えた / 左スワイプで次へ・右スワイプで戻る</span></span></div>
        <div v-if="hasPhonetic" v-show="!cardOnly" class="card-preferences">
          <button type="button" class="phonetic-toggle" :aria-pressed="phonetic" @click="togglePhonetic">音韻符号化 {{ phonetic ? 'ON' : 'OFF' }}</button>
        </div>
        <div class="swipe-area" @pointerdown.passive="beginSwipe" @pointerup="endSwipe" @pointercancel="swipe.cancel()" @click.capture="blockSwipeClick">
          <div class="question-card">
            <div class="card-display">
              <span class="question-number">{{ reviewCard ? '確認 ' + reviewCard.id : '全' + selectedCards.length + '問中 ' + questionNumber + '問目' }}</span>
              <strong v-if="!reviewCard" class="pass-score">○ {{ hitsFor(activeCard) }}/3</strong>
              <button v-if="!cardOnly" type="button" class="display-toggle" :aria-pressed="cardOnly" aria-label="周囲を隠す" title="周囲を隠す（Escで戻る）" @click="toggleCardOnly">
                <span class="display-icon" aria-hidden="true">□</span>
                <span class="display-hint"><kbd>Esc</kbd>で戻る</span>
              </button>
            </div>
            <div ref="question" class="question" role="group" aria-label="問題。押すと下に答えを表示" :aria-expanded="study.revealed" aria-controls="flashcard-answer" tabindex="0"
              @click="flipQuestion" @keydown.enter.self.prevent="flipQuestion">
              <span class="prompt" v-html="activeCard.questionHtml" />
            </div>
            <div v-if="study.revealed" id="flashcard-answer" class="answer" :class="{ 'hide-phonetic': !phonetic }" aria-live="polite" @click="flipQuestion">
              <p class="eyebrow">答え</p><div v-html="activeCard.answerHtml" />
            </div>
            <div v-if="!reviewCard" class="question-controls">
              <button type="button" class="previous" :disabled="!study.canGoBack" aria-keyshortcuts="ArrowLeft ArrowUp" aria-label="前の問題へ戻る" @click="move(-1); focusQuestion()">
                <span aria-hidden="true">←</span><span class="control-caption">戻る</span>
              </button>
              <button type="button" class="primary" :class="{ 'rating-pressed': pressedRating === 'known' }" @pointerdown.left="pressedRating = 'known'" aria-keyshortcuts="Space" aria-label="覚えた" title="押すかスペースキーで〇" @click="rate(true)">
                <span aria-hidden="true">〇</span>
              </button>
              <button type="button" class="next" :class="{ 'rating-pressed': pressedRating === 'unknown' }" @pointerdown.left="pressedRating = 'unknown'" aria-keyshortcuts="ArrowRight" aria-label="まだ覚えていないので次へ" title="未習得のまま次へ" @click="rate(false)">
                <span aria-hidden="true">→</span><span class="control-caption">次へ</span>
              </button>
            </div>
          </div>
          <div v-if="study.revealed && activeCard.referenceHtml" class="references" v-html="activeCard.referenceHtml" />
        </div>
        <nav v-show="!cardOnly" v-if="!reviewCard && study.hasMore" class="set-navigation" aria-label="セット移動">
          <button type="button" class="next-batch" @click="startNextBatch">次のセットへ</button>
        </nav>
      </template>
      <div v-else class="empty" role="status" @pointerdown.passive="beginSwipe" @pointerup="endSwipe" @pointercancel="swipe.cancel()" @click.capture="blockSwipeClick">
        <template v-if="study.cards.length">
          <h2 role="status">{{ study.remainingCount ? '今出題できる問題はありません' : 'この範囲の全問をクリアしました！' }}</h2>
          <p v-if="study.remainingCount">「回数表」で応用問題の解放条件を確認できます。</p>
          <p v-else>「覚えたリスト」から、いつでも見返せます。</p>
          <button v-if="study.canGoBack" type="button" @click="move(-1); focusQuestion()">直前の回答を取り消す</button>
        </template>
        <h2 v-else>{{ selection.technology ? 'この選択範囲の問題は準備中です' : 'この用途の問題は準備中です' }}</h2>
      </div>
    </div>
    <p v-if="web && archiveError" class="notice" role="status">{{ archiveError }}</p>
    <p v-show="!cardOnly" v-if="countsNotice" class="notice" role="status">{{ countsNotice }}</p>
    <button v-if="modal || term" class="dialog-backdrop" type="button" tabindex="-1" aria-label="一覧・解説を閉じる" @click="closeActiveDialog" @wheel.prevent />
    <dialog ref="dialog" class="history-modal" :class="{ 'hide-phonetic': !phonetic }" aria-labelledby="history-modal-title" @close="modal = ''">
      <div class="modal-heading">
        <h2 id="history-modal-title">{{ modal === 'learned' ? '覚えたリスト' : '回数表' }}</h2>
        <button type="button" class="modal-close" aria-label="閉じる" @click="closeModal">×</button>
      </div>
      <template v-if="modal === 'learned'">
        <p>覚えた問題 {{ remembered.length }} 問</p>
        <p v-if="!remembered.length">覚えた問題はまだありません。</p>
        <article v-for="card in remembered" :key="card.id" class="remembered-card">
          <p class="eyebrow">{{ card.technology }} · {{ card.id }}</p>
          <div v-html="card.questionHtml" />
          <details><summary>答えを見る</summary>
            <div v-html="card.answerHtml" />
            <div v-if="card.referenceHtml" v-html="card.referenceHtml" />
          </details>
        </article>
      </template>
      <template v-else-if="modal === 'counts'">
        <template v-if="web">
          <div class="review-filters">
            <label>表示
              <select class="review-range" :value="range" @change="changeRange($event.target.value)">
                <option value="counts">回数表（{{ selection.technology }}）</option>
                <option value="subject">{{ selection.technology }}の履歴</option>
                <option value="web">Web制作全体の履歴</option>
              </select>
            </label>
            <label v-if="range !== 'counts'">期間
              <select class="review-round" v-model.number="round" @change="logPage = 0">
                <option :value="0">全期間</option>
                <option v-for="r in currentRound" :key="r" :value="currentRound-r+1">第{{ currentRound-r+1 }}巡{{ r === 1 ? '（今回）' : '' }}</option>
              </select>
            </label>
          </div>
          <details class="review-help">
            <summary>復習・解放・一巡のしくみ</summary>
            <p>○は答えを見る前に思い出せたとき、次へ（→）はもう一度練習したいときに押します。戻る操作で直前の判定を取り消せます。スワイプだけでは採点しません。</p>
            <p>○が付いたカードは、同じ回数のほかのカードが終わるまで出ません。たとえば、AとBでAに○を付けると、Aは1/3で待ちます。Bにも○が付くと、2回目が始まります。</p>
            <p>×のカードは残りの最後に回ります。○が合計3回になるとクリアし、覚えたリストに入ります。以前の「覚えた」は引き継ぎます。必要な基本カードがすべてクリアになると応用問題が開きます。</p>
            <p>一巡は使い始めまたはリセットから次のリセットまでです。分野のリセットはその分野だけ、全体リセットはWeb制作と全分野の一巡を更新します。回数表の「回数をリセット」は表示用の回数だけを消します。</p>
            <p>新しい履歴はこのブラウザに自動保存します。導入前の回数は元の回数表に残り、日時の分からない過去分は一巡の履歴に加えません。ブラウザのデータ消去で記録は失われます。</p>
          </details>
          <details class="review-help review-reset">
            <summary>一巡をリセット</summary>
            <p>リセットする範囲を選んでください。過去の一巡の記録は残ります。</p>
            <p><label><input type="radio" v-model="resetAll" :value="false"> {{ selection.technology }}だけ（第{{ subjectRound(review, selection.technology) }}巡を終了）</label></p>
            <p><label><input type="radio" v-model="resetAll" :value="true"> Web制作全体（第{{ review.round }}巡と各分野の一巡を終了）</label></p>
            <button type="button" class="review-confirm" @click="resetWeb">一巡をリセット</button>
          </details>
          <template v-if="range !== 'counts'">
            <p class="review-total">学習 {{ summary.days }} 日 ・ 回答 {{ summary.rows.length }} 回 ・ ○ {{ summary.known }} 回 ・ × {{ summary.rows.length - summary.known }} 回 ・ 即答 {{ summary.fast }} 回</p>
            <details class="review-help">
              <summary>回答履歴を開く</summary>
              <p v-if="!summary.rows.length">この期間の回答はまだありません。</p>
              <p v-for="item in summary.rows.slice(logPage*30, logPage*30+30)" :key="item.seq">
                {{ clockText(item.at) }}　{{ item.id }}　{{ item.fast ? '即答○' : item.ok ? '○' : '×' }}
                {{ item.ms == null ? '' : (item.ms/1000).toFixed(2)+'秒' }}
              </p>
              <button type="button" v-if="logPage" @click="logPage--">新しい30件</button>
              <button type="button" v-if="(logPage+1)*30 < summary.rows.length" @click="logPage++">前の30件</button>
            </details>
            <button type="button" class="review-export" @click="saveFile">Web制作の全履歴を保存（JSON）</button>
          </template>
        </template>
        <p v-if="!web || range === 'counts'">選択中の用途・技術分野の全問題です。回数はこのブラウザに保存します。</p>
        <button type="button" v-if="!web || range === 'counts'" class="counts-reset" :disabled="!selectedCards.length" @click="clearCounts">回数をリセット</button>
        <p v-if="countsNotice" role="status">{{ countsNotice }}</p>
        <div class="counts-scroll">
          <table class="counts-table">
            <caption class="sr-only">各問題で○・×を押した回数</caption>
            <thead><tr><th scope="col">問題</th><th scope="col">○</th><th scope="col">×</th></tr></thead>
            <tbody><tr v-for="(card, index) in displayed" :key="card.id">
              <th scope="row"><span>問題{{ index + 1 }}</span><div v-html="card.questionHtml" />
                <small v-if="!web || range === 'counts'" class="review-state">{{ card.id }} · {{ cardStatus(card) }}</small>
                <small v-else-if="web">{{ card.id }}</small></th>
              <td>{{ displayedCounts[card.id]?.known || 0 }}</td><td>{{ displayedCounts[card.id]?.unknown || 0 }}</td>
            </tr></tbody>
          </table>
        </div>
      </template>
    </dialog>
    <dialog ref="termDialog" class="history-modal term-modal" aria-labelledby="term-modal-title" @close="termClosed">
      <template v-if="term">
        <div class="modal-heading">
          <h2 id="term-modal-title">{{ term.title }}</h2>
          <button type="button" class="term-close" aria-label="解説を閉じる" @click="closeTerm">×</button>
        </div>
        <p v-if="term.loading" role="status">解説を読み込んでいます。</p>
        <p v-else-if="term.error" role="status">解説を読み込めませんでした。<a :href="term.href" @click.stop>記事を開く</a></p>
        <div v-else class="term-content vp-doc" v-html="term.html" />
      </template>
    </dialog>
    <p v-show="!cardOnly" v-if="notice" class="notice" role="status">{{ notice }}</p>
  </section>
</template>

<style scoped>
/* Shared design values for the study screen. */
.flashcard {
  --flashcard-space-small: 8px;
  --flashcard-space-medium: 16px;
  --flashcard-space-section: 24px;
  --flashcard-radius: 8px;
  --flashcard-input-height: 44px;
  width: 100%; max-width: calc(var(--wiki-header-width, 800px) + var(--wiki-header-gap, 24px) + var(--wiki-header-gap, 24px)); margin: 0 auto; padding: var(--flashcard-space-section) var(--wiki-header-gap, 24px);
  font-size: 16px; line-height: 1.75;
}
.flashcard__heading { margin: 0 0 var(--flashcard-space-section); }
h1 { font-size: clamp(24px, 4vw, 34px); font-weight: 700; line-height: 1.45; margin: 0; }
.flashcard__body { padding: var(--flashcard-space-medium); border: 1px solid var(--vp-c-divider); border-radius: var(--flashcard-radius); background: var(--vp-c-bg); }
.block-title { margin: 0; font-size: 16px; line-height: 1.5; font-weight: 600; }
.eyebrow { display: block; color: var(--vp-c-text-2); font-size: 14px; font-weight: 600; }
.card-anchors { position: absolute; width: 0; height: 0; overflow: hidden; }

/* Study settings. */
.study-settings { margin-bottom: var(--flashcard-space-section); padding: var(--flashcard-space-medium); border: 1px solid var(--vp-c-divider); border-radius: var(--flashcard-radius); }
.study-settings .block-title { margin-bottom: var(--flashcard-space-small); }
.study-settings__fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: var(--flashcard-space-small); min-width: 0; margin: 0; padding: 0; border: 0; }
.study-settings label { display: grid; min-width: 0; gap: var(--flashcard-space-small); color: var(--vp-c-text-2); font-size: 14px; }
.study-settings select { width: 100%; min-width: 0; height: var(--flashcard-input-height); padding: var(--flashcard-space-small); border: 1px solid var(--vp-c-divider); border-radius: var(--flashcard-radius); color: var(--vp-c-text-1); background: var(--vp-c-bg); font: inherit; font-size: 16px; line-height: 1.5; }
.study-settings label.random-order { display: flex; grid-column: 1 / -1; align-items: center; color: var(--vp-c-text-1); cursor: pointer; }
input[type="checkbox"] { width: 18px; height: 18px; margin: 0; accent-color: var(--vp-c-brand-1); }

/* Study progress and history actions. */
.study-progress { display: grid; grid-template-columns: auto minmax(0, 1fr); align-items: center; gap: var(--flashcard-space-small) var(--flashcard-space-medium); margin-bottom: var(--flashcard-space-section); padding: var(--flashcard-space-medium); border-radius: var(--flashcard-radius); background: var(--vp-c-bg-soft); }
.study-progress__actions { display: flex; flex-wrap: wrap; justify-content: flex-end; align-items: center; gap: var(--flashcard-space-small); }
.study-progress__actions button { min-height: 32px; padding: 0; border: 0; color: var(--vp-c-text-2); background: transparent; font-size: 12px; }
.study-progress__actions button:hover:not(:disabled) { color: var(--vp-c-brand-1); background: transparent; text-decoration: underline; }
.study-progress__position { margin: 0; color: var(--vp-c-brand-1); font-size: 22px; line-height: 1.5; }
.study-progress__position strong { font-weight: 600; }
.study-progress__mastery { margin: 0; color: var(--vp-c-text-2); font-size: 14px; text-align: right; }
.study-progress__bar { display: block; grid-column: 1 / -1; width: 100%; height: var(--flashcard-space-small); border: 0; border-radius: var(--flashcard-radius); overflow: hidden; background: var(--vp-c-divider); accent-color: var(--vp-c-brand-1); }
progress::-webkit-progress-bar { background: var(--vp-c-divider); }
progress::-webkit-progress-value { background: var(--vp-c-brand-1); }
progress::-moz-progress-bar { background: var(--vp-c-brand-1); }

/* Question card and its optional answer. */
.position { display: flex; justify-content: flex-end; margin-bottom: var(--flashcard-space-small); color: var(--vp-c-text-2); font-size: 12px; }
.touch-guide { display: none; }
.card-preferences { display: flex; justify-content: flex-end; margin-bottom: var(--flashcard-space-small); }
button.phonetic-toggle { min-height: var(--flashcard-input-height); padding: var(--flashcard-space-small) var(--flashcard-space-medium); font-size: 12px; }
.swipe-area { touch-action: pan-y pinch-zoom; }
.question-card { padding: var(--flashcard-space-medium); border: 1px solid var(--vp-c-divider); border-radius: var(--flashcard-radius); overflow: hidden; background: var(--vp-c-bg); }
.card-display { display: flex; align-items: center; justify-content: space-between; gap: var(--flashcard-space-small); }
.question-number { color: var(--vp-c-text-2); font-size: 14px; }
button.display-toggle { display: inline-flex; align-items: center; justify-content: center; flex: none; gap: 7px; min-height: 44px; padding: var(--flashcard-space-small); border: 0; color: var(--vp-c-brand-1); background: transparent; }
button.display-toggle:hover:not(:disabled) { background: var(--vp-c-bg-soft); }
.display-hint { font-size: 12px; color: var(--vp-c-text-2); }
.display-hint kbd { margin-right: 3px; padding: 1px 4px; font: inherit; border: 1px solid var(--vp-c-divider); border-radius: 4px; }
.display-icon { display: block; font-size: 22px; line-height: 1; }
.question { display: flex; align-items: center; width: 100%; min-height: 168px; padding: var(--flashcard-space-section) 0; border: 0; border-radius: 0; color: var(--vp-c-text-1); text-align: left; cursor: pointer; -webkit-user-select: text; user-select: text; }
.prompt { display: block; margin: 0; font-size: clamp(22px, 2.5vw, 24px); font-weight: 600; line-height: 1.7; overflow-wrap: anywhere; }
.answer { margin-bottom: var(--flashcard-space-medium); padding: var(--flashcard-space-medium); border-top: 1px solid var(--vp-c-divider); border-radius: var(--flashcard-radius); background: var(--vp-c-bg-alt); overflow-wrap: anywhere; }
.answer :deep(p) { margin: var(--flashcard-space-small) 0 0; }
.answer :deep(img) { display: block; max-width: 100%; height: auto; margin: var(--flashcard-space-medium) 0; }
.answer :deep(pre) { max-width: 100%; white-space: pre-wrap; overflow-wrap: anywhere; padding: var(--flashcard-space-medium); }
.answer.hide-phonetic :deep(.phonetic-reading) { display: none; }
.prompt :deep(a), .answer :deep(a) { color: var(--vp-c-brand-1); text-decoration: underline; text-underline-offset: 3px; }
.prompt :deep(a:focus-visible), .answer :deep(a:focus-visible) { outline: 3px solid var(--vp-c-brand-1); outline-offset: 3px; }
:deep(code) { font-family: var(--vp-font-family-mono); font-size: .95em; border-radius: 4px; background: var(--vp-c-bg-soft); padding: 2px 5px; }
.references { margin-top: var(--flashcard-space-small); font-size: 14px; }
.references :deep(a) { color: var(--vp-c-brand-1); text-decoration: underline; }
.references :deep(.unavailable) { color: var(--vp-c-text-2); }

/* Question controls. Keep the existing known button and rating feedback. */
button { font: inherit; color: var(--vp-c-text-1); cursor: pointer; border: 1px solid var(--vp-c-divider); border-radius: var(--flashcard-radius); padding: 8px 16px; background: var(--vp-c-bg); min-height: 44px; }
button:hover:not(:disabled):not(.question) { background: var(--vp-c-bg-soft); }
button:disabled { opacity: .45; cursor: default; }
button:focus-visible, .question:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible { outline: 3px solid var(--vp-c-brand-1); outline-offset: 4px; }
.question:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: -3px; }
.question-controls { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: var(--flashcard-space-small); padding-top: var(--flashcard-space-section); border-top: 1px solid var(--vp-c-divider); }
.question-controls button { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; min-height: 60px; padding: 10px 6px; font-size: 24px; line-height: 1; }
.control-caption { font-size: 12px; line-height: 1.4; }
.question-controls button:disabled { pointer-events: none; }
button.primary { color: white; background: var(--vp-c-brand-1); border-color: var(--vp-c-brand-1); }
button.primary:hover:not(:disabled) { background: var(--vp-c-brand-2); }
.question-controls button, .question-controls button:hover:not(:disabled) { color: #234c3f; background: #fff; border-color: var(--vp-c-divider); }
.question-controls button.rating-pressed:not(:disabled) { background: #DFE4E1; }

/* Set navigation, completion and status messages. */
.set-navigation { margin-top: var(--flashcard-space-section); }
.next-batch { width: 100%; min-height: 52px; padding: var(--flashcard-space-medium); }
.empty { padding: var(--flashcard-space-medium); border: 1px solid var(--vp-c-divider); border-radius: var(--flashcard-radius); text-align: center; }
.empty h2 { font-size: 22px; font-weight: 600; }
.empty p { margin: var(--flashcard-space-small) 0 var(--flashcard-space-medium); }
.notice { margin-top: var(--flashcard-space-small); padding: var(--flashcard-space-medium); border-left: 4px solid var(--vp-c-brand-1); background: var(--vp-c-bg-soft); }
.review-note { padding: var(--flashcard-space-medium); border-radius: var(--flashcard-radius); background: var(--vp-c-brand-soft); }
.finish-review { display: block; min-height: 44px; color: var(--vp-c-brand-1); text-decoration: underline; }

/* Focused study keeps the same card and navigation. */
.flashcard.card-only { min-height: 100dvh; display: flex; flex-direction: column; justify-content: center; }
.flashcard.card-only .flashcard__body { padding: 0; border: 0; }
:global(html.wiki-card-only .VPNav), :global(html.wiki-card-only .VPLocalNav), :global(html.wiki-card-only .VPFooter), :global(html.wiki-card-only .analytics) { display: none; }
:global(html.wiki-card-only .VPContent) { padding-top: 0; }

/* Existing learned-list and explanation dialogs. */
.history-modal { position: fixed; inset: calc(var(--vp-nav-height) + 16px) 0 auto; z-index: calc(var(--vp-z-index-nav) - 5); width: min(var(--wiki-header-width, 800px), calc(100% - var(--wiki-header-gap, 16px) - var(--wiki-header-gap, 16px))); max-height: calc(100dvh - var(--vp-nav-height) - 32px); margin: 0 auto; padding: 16px; color: var(--vp-c-text-1); background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); border-radius: 8px; overflow: auto; overscroll-behavior: contain; }
.term-modal { z-index: calc(var(--vp-z-index-nav) - 4); }
button.dialog-backdrop, button.dialog-backdrop:hover:not(:disabled) { position: fixed; inset: var(--vp-nav-height) 0 0; z-index: calc(var(--vp-z-index-nav) - 6); width: 100%; padding: 0; border: 0; border-radius: 0; background: #142c2459; cursor: default; touch-action: none; }
.modal-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; position: sticky; top: -16px; padding: 8px 0; background: var(--vp-c-bg); z-index: 1; }
.modal-heading h2 { margin: 0; font-size: 22px; font-weight: 600; }
.remembered-card { border-top: 1px solid var(--vp-c-divider); margin-top: 16px; padding-top: 16px; overflow-wrap: anywhere; }
.history-modal details { margin: 12px 0; }
.history-modal summary { cursor: pointer; }
.history-modal :deep(img) { max-width: 100%; height: auto; }
.history-modal :deep(pre) { overflow: auto; }
.history-modal :deep(a) { color: var(--vp-c-brand-1); text-decoration: underline; }
.history-modal.hide-phonetic :deep(.phonetic-reading) { display: none; }
.term-content { padding: 8px 0; font-size: 16px; line-height: 1.8; overflow-wrap: anywhere; }
.term-content :deep(img) { display: block; margin: 16px 0; }
.term-content :deep(h3), .term-content :deep(h4) { margin: 20px 0 10px; }
.term-content :deep(p), .term-content :deep(ul), .term-content :deep(ol) { margin: 12px 0; }
.counts-reset { margin: 12px 0; }
.counts-scroll { overflow-x: auto; }
.counts-table { width: 100%; border-collapse: collapse; font-size: 14px; }
.counts-table th, .counts-table td { border-bottom: 1px solid var(--vp-c-divider); padding: 10px 6px; }
.counts-table tbody th { text-align: left; font-weight: 400; overflow-wrap: anywhere; }
.counts-table tbody th > span { color: var(--vp-c-text-2); font-size: 12px; }
.counts-table td { min-width: 40px; text-align: center; }
.sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
@media (max-width: 600px) {
  .flashcard { padding: var(--flashcard-space-medium); }
  .keyboard-guide { display: none; }
  .touch-guide { display: inline; }
}
@media (max-width: 360px) {
  .study-settings__fields { grid-template-columns: 1fr; }
  .study-progress { grid-template-columns: 1fr; }
  .study-progress__actions { justify-content: flex-start; }
  .study-progress__mastery { text-align: left; }
}
.review-filters { display: flex; gap: 12px; flex-wrap: wrap; margin: 12px 0; }
.review-filters label { display: grid; gap: 4px; max-width: 100%; }
.review-filters select { border: 1px solid var(--vp-c-divider); border-radius: 6px; padding: 6px 10px; background: var(--vp-c-bg); color: inherit; }
.pass-score { color: var(--vp-c-brand-1); white-space: nowrap; font-size: 14px; }
.pass-help, .pass-result { margin: 8px 0; font-size: 14px; line-height: 1.7; }
.pass-result { color: var(--vp-c-brand-1); font-weight: 600; overflow-wrap: anywhere; }
.review-help { margin: 12px 0; }
.review-help summary, .review-state { color: var(--vp-c-brand-1); }
.review-help summary { cursor: pointer; }
.review-help p, .review-total { margin: 8px 0; font-size: 14px; }
.review-help button, .review-confirm, .review-export { margin: 8px 12px 8px 0; color: var(--vp-c-brand-1); }
.review-state { display: block; overflow-wrap: anywhere; margin-top: 6px; }
</style>
