<script setup>
import { computed, nextTick, onMounted, onUnmounted, reactive, ref, watch } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as decks } from '../flashcards.data.js'
import { isExamPath, scopeDecks } from '../exam-paths.mjs'
import { defaultSelection, listPurposes, listTechnologies, listLevels, selectCards, practiceTypes, cardId } from './flashcard-categories.mjs'
import { createStudy, loadHistory, saveHistory, storageKey } from './flashcard-state.mjs'
import { startQuestionOptions, batchSizeOptions, loadSettings, saveSettings, settingsKey, phoneticKey, loadPhonetic, savePhonetic } from './flashcard-settings.mjs'
import { learnedCards } from './flashcard-learned.mjs'
import { countsKey, loadCounts, saveCounts, recordRating, resetCounts } from './flashcard-counts.mjs'
import { explanationURL, extractExplanation } from './flashcard-explanations.mjs'
import { blocksSwipe, createSwipe } from './flashcard-swipe.mjs'

const { page } = useData()
const scopedDecks = computed(() => scopeDecks(decks, page.value.relativePath))
const deck = computed(() => decks.find(item => item.path === page.value.relativePath))
const selection = reactive({ ...defaultSelection(scopedDecks.value, page.value.relativePath), practice: 'all' })
const purposes = computed(() => listPurposes(scopedDecks.value, !isExamPath(page.value.relativePath)))
const technologies = computed(() => listTechnologies(scopedDecks.value, selection.purpose))
const levels = computed(() => listLevels(scopedDecks.value, selection.purpose, selection.technology))
const selectedCards = computed(() => selectCards(scopedDecks.value, selection))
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
function choosePractice(value) { selection.practice = value; finishReview() }
function choosePurpose(value) {
  finishReview()
  selection.purpose = value
  selection.technology = listTechnologies(scopedDecks.value, value)[0] || ''
  selection.level = 'all'
}
function chooseTechnology(value) { finishReview(); selection.technology = value; selection.level = 'all' }
const notice = ref(''), settingsNotice = ref(''), ready = ref(false), question = ref()
const batchSizes = computed(() => batchSizeOptions(selectedCards.value.length, study.batchSize))
const starts = computed(() => startQuestionOptions(selectedCards.value.length))
const counts = ref({}), countsNotice = ref(''), modal = ref(''), dialog = ref()
const termDialog = ref(), term = ref(null)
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
  if (!termDialog.value.open) termDialog.value.showModal()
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
const remembered = computed(() => learnedCards(scopedDecks.value, study.history))
function openModal(kind) { modal.value = kind; swipe.cancel(); dialog.value?.showModal() }
function closeModal() { dialog.value?.close(); modal.value = '' }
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
watch(cardOnly, value => document.documentElement.classList.toggle('wiki-card-only', value), { flush: 'sync' })
watch([() => study.current, notice, settingsNotice], ([card, warning, settingsWarning]) => {
  if (!card || warning || settingsWarning) cardOnly.value = false
})
const intro = withBase('/08_暗記/01_暗記の使い方.html')
const questionNumber = computed(() => selectedCards.value.findIndex(card => card.id === study.current?.id) + 1)
watch(() => page.value.relativePath, () => { Object.assign(selection, defaultSelection(scopedDecks.value, page.value.relativePath), { practice: 'all' }); if (ready.value) openLinkedCard() })
watch(selectedCards, cards => { swipe.cancel(); study.setCards(cards) })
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
function rate(value) {
  if (reviewCard.value) return
  const id = study.current?.id
  if (study.rate(value)) {
    counts.value = recordRating(counts.value, id, value)
    persistCounts()
    persist()
    focusQuestion()
  }
}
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
  if (study.move(step)) persist()
}
function startNextBatch() { study.nextBatch(); focusQuestion() }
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
  if (window.confirm('この選択範囲の学習履歴をリセットして、覚えた問題も再出題しますか？')) { study.reset(); persist(); focusQuestion() }
}
function keyboard(event) {
  if (modal.value || term.value || event.defaultPrevented || event.repeat || event.isComposing || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || !ready.value || (!activeCard.value && !(['ArrowUp', 'ArrowLeft'].includes(event.key) && study.canGoBack))) return
  const control = event.target?.closest?.('a, button, input, select, textarea, [contenteditable], [role="textbox"]')
  if (event.target?.isContentEditable || (control && !control.matches('.question, .controls button'))) return
  if (reviewCard.value && event.key !== 'ArrowDown') return
  if (!['ArrowLeft', 'ArrowRight', 'ArrowDown', ' ', 'ArrowUp'].includes(event.key)) return
  event.preventDefault()
  swipe.cancel()
  if (event.key === 'ArrowDown') study.revealed = !study.revealed
  else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') { move(-1); focusQuestion() }
  else { pressedRating.value = event.key === ' ' ? 'known' : 'unknown'; rate(event.key === ' ') }
}
function storageChanged(event) {
  if (event.key === countsKey || event.key === null) restoreCounts()
  if (event.key === phoneticKey || event.key === null) phonetic.value = loadPhonetic(() => window.localStorage)
  if (event.key === settingsKey || event.key === null) restoreSettings()
  if (event.key === storageKey || event.key === null) restore()
}
onMounted(() => { phonetic.value = loadPhonetic(() => window.localStorage); restoreSettings(); restore(); restoreCounts(); ready.value = true; openLinkedCard(); window.addEventListener('hashchange', openLinkedCard); window.addEventListener('popstate', openLinkedCard); window.addEventListener('storage', storageChanged); window.addEventListener('keydown', keyboard); window.addEventListener('keyup', releaseRatingKey); window.addEventListener('pointerup', clearRatingPress); window.addEventListener('pointercancel', clearRatingPress); window.addEventListener('blur', clearRatingPress) })
onUnmounted(() => {
  termRequest?.abort()
  window.removeEventListener('hashchange', openLinkedCard)
  window.removeEventListener('popstate', openLinkedCard)
  window.removeEventListener('storage', storageChanged)
  window.removeEventListener('keydown', keyboard)
  window.removeEventListener('keyup', releaseRatingKey)
  window.removeEventListener('pointerup', clearRatingPress)
  window.removeEventListener('pointercancel', clearRatingPress)
  window.removeEventListener('blur', clearRatingPress)
  document.documentElement.classList.remove('wiki-card-only')
})
</script>

<template>
  <section class="flashcards" :class="{ 'card-only': cardOnly }" aria-labelledby="flashcard-title" @click="showExplanation">
    <div class="card-anchors" aria-hidden="true"><span v-for="card in deck?.cards || []" :id="card.id.toLowerCase()" :key="card.id" /></div>
    <a v-show="!cardOnly" class="back" :href="intro">暗記の使い方</a>
    <header v-show="!cardOnly">
      <h1 id="flashcard-title">{{ selection.technology ? selection.technology + '単語帳' : '暗記カード' }}</h1>
    </header>
    <fieldset v-show="!cardOnly && !reviewCard" class="classification" :disabled="!ready">
      <legend>学習する範囲</legend>
      <label>用途
        <select :value="selection.purpose" @change="choosePurpose($event.target.value)">
          <option v-for="purpose in purposes" :key="purpose" :value="purpose">{{ purpose }}</option>
        </select>
      </label>
      <label>技術分野
        <select :value="selection.technology" :disabled="!technologies.length" @change="chooseTechnology($event.target.value)">
          <option v-if="!technologies.length" value="">準備中</option>
          <option v-for="technology in technologies" :key="technology" :value="technology">{{ technology }}</option>
        </select>
      </label>
      <label>学習区分
        <select class="practice-select" :value="selection.practice" @change="choosePractice($event.target.value)">
          <option value="all">すべて</option>
          <option v-for="(label, value) in practiceTypes" :key="value" :value="value">{{ label }}</option>
          <option value="unset">未分類</option>
        </select>
      </label>
      <label>チャンクレベル
        <select :value="selection.level" @change="finishReview(); selection.level = $event.target.value" :disabled="!levels.length">
          <option value="all">全レベル</option>
          <option v-for="level in levels" :key="level === null ? 'unset' : level" :value="level === null ? 'unset' : String(level)">{{ level === null ? 'レベル未設定' : 'レベル ' + level }}</option>
        </select>
      </label>
    </fieldset>
    <div v-show="!cardOnly && !reviewCard" class="summary" aria-live="polite">
      <div class="set-progress"><span class="eyebrow">このセット</span><p v-if="study.order.length"><strong>{{ study.index + 1 }}</strong> / {{ study.order.length }} 問</p><p v-else>{{ study.cards.length ? '完了' : '準備中' }}</p></div>
      <div class="history-actions">
        <button type="button" class="reset" :disabled="!ready || !study.cards.length" @click="reset">リセット</button>
        <button type="button" class="learned-link" :disabled="!ready" @click="openModal('learned')">覚えたリスト</button>
        <button type="button" class="counts-link" :disabled="!ready" @click="openModal('counts')">回数表</button>
      </div>
      <div class="mastery"><span class="eyebrow">習得率 {{ study.percent }}%・覚えた {{ study.knownCount }} 問</span><progress :value="study.knownCount" :max="study.cards.length || 1" aria-label="選択範囲の習得率" /></div>
    </div>
    <fieldset v-show="!cardOnly && !reviewCard" class="options" :disabled="!ready">
      <legend>出題の設定</legend>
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
      <label><input type="checkbox" :checked="study.shuffled" @change="study.setRandom($event.target.checked)">ランダム順</label>
    </fieldset>
    <p v-show="!cardOnly" class="practice-note">{{ selection.practice === 'predict' ? '条件から結果と理由を考えます。即答の速さは求めません。' : selection.practice === 'recall' ? '制作で繰り返し使う知識を、素早く取り出すための練習です。' : '即答する知識と、条件から挙動を予測する知識を選んで練習できます。' }}</p>
    <p v-if="reviewNotice" class="notice" role="status">{{ reviewNotice }}</p>
    <p v-if="reviewCard" class="review-note" role="status">{{ reviewCard.id }}を確認しています。学習履歴は変更しません。<button type="button" class="finish-review" @click="finishReview">通常の学習へ戻る</button></p>
    <p v-show="!cardOnly && !reviewCard" class="study-note">覚えた問題は出題しません。未習得の問題は繰り返し出題します。覚えきる前でも、次のセットへ進めます。</p>
    <p v-show="!cardOnly" v-if="settingsNotice" class="notice" role="status">{{ settingsNotice }}</p>
    <p v-if="!ready" class="loading" role="status">学習履歴を読み込んでいます。</p>
    <template v-else-if="activeCard">
      <div v-show="!cardOnly && !reviewCard" class="position"><span>選択範囲の残り {{ study.remainingCount }} 問</span><span class="key-guide">← 戻る / ↓ 答え / スペースで〇 / → 次へ</span></div>
      <p v-if="activeCard.practice" class="practice-label">{{ practiceTypes[activeCard.practice] }}</p>
      <p v-if="activeCard.level != null" class="chunk">チャンクレベル {{ activeCard.level }}</p>
      <div v-show="!cardOnly" class="card-preferences">
        <div class="display-options">
          <button type="button" class="phonetic-toggle" :aria-pressed="phonetic" @click="togglePhonetic">音韻符号化 {{ phonetic ? 'ON' : 'OFF' }}</button>
        </div>
      </div>
      <div class="swipe-area" @pointerdown.passive="beginSwipe" @pointerup="endSwipe" @pointercancel="swipe.cancel()" @click.capture="blockSwipeClick">
        <div class="card">
          <div class="card-display">
            <span class="eyebrow question-number">{{ reviewCard ? '確認 ' + reviewCard.id : '問題' + questionNumber + '/' + study.remainingCount }}</span>
            <button type="button" class="display-toggle" :aria-pressed="cardOnly" :aria-label="cardOnly ? '周囲を表示' : '周囲を隠す'" :title="cardOnly ? '周囲を表示' : '周囲を隠す'" @click="toggleCardOnly">
              <span class="display-icon" aria-hidden="true">{{ cardOnly ? 'ー' : '□' }}</span>
            </button>
          </div>
          <div ref="question" class="question" role="group" aria-label="問題。押すと下に答えを表示" :aria-expanded="study.revealed" aria-controls="flashcard-answer" tabindex="0"
            @click="flipQuestion" @keydown.enter.self.prevent="flipQuestion">
            <span class="prompt" v-html="activeCard.questionHtml" />
            <span class="question-hint">{{ study.revealed ? '押すと答えを閉じる' : '問題を押すと下に答えが開きます' }}</span>
          </div>
          <div v-if="study.revealed" id="flashcard-answer" class="answer" :class="{ 'hide-phonetic': !phonetic }" aria-live="polite">
            <p class="eyebrow">答え</p><div v-html="activeCard.answerHtml" />
          </div>
          <div v-if="!reviewCard" class="controls">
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
        <p v-if="study.revealed && activeCard.dependsOn?.length" class="dependencies">形成に利用する下位チャンク：{{ activeCard.dependsOn.join('、') }}</p>
        <div v-if="study.revealed && activeCard.referenceHtml" class="references" v-html="activeCard.referenceHtml" />
      </div>
      <p v-show="!cardOnly" class="swipe-hint">左スワイプで次へ・右スワイプで前へ</p>
      <button v-show="!cardOnly" v-if="!reviewCard && study.hasMore" type="button" class="next-batch" @click="startNextBatch">次のセットへ</button>
    </template>
    <div v-else class="empty" role="status" @pointerdown.passive="beginSwipe" @pointerup="endSwipe" @pointercancel="swipe.cancel()" @click.capture="blockSwipeClick">
      <h2>{{ study.hasMore ? 'このセットをすべて覚えました' : study.cards.length ? '全問、習得済みです' : selection.technology ? 'この選択範囲の問題は準備中です' : 'この用途の問題は準備中です' }}</h2>
      <p v-if="study.hasMore">未習得の問題は、あと{{ study.remainingCount }}問あります。</p>
      <p v-else>{{ study.cards.length ? 'もう一度出題するには、上の「リセット」を使ってください。' : '問題が追加されると、ここから学習できます。' }}</p>
      <button v-if="study.hasMore" type="button" class="primary" @click="startNextBatch">次のセットへ</button>
    </div>
    <p v-show="!cardOnly" v-if="countsNotice" class="notice" role="status">{{ countsNotice }}</p>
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
        <p>選択中の用途・技術分野・学習区分・レベルの全問題です。回数はこのブラウザに保存します。</p>
        <button type="button" class="counts-reset" :disabled="!selectedCards.length" @click="clearCounts">回数をリセット</button>
        <p v-if="countsNotice" role="status">{{ countsNotice }}</p>
        <div class="counts-scroll">
          <table class="counts-table">
            <caption class="sr-only">各問題で○・×を押した回数</caption>
            <thead><tr><th scope="col">問題</th><th scope="col">○</th><th scope="col">×</th></tr></thead>
            <tbody><tr v-for="(card, index) in selectedCards" :key="card.id">
              <th scope="row"><span>問題{{ index + 1 }}</span><div v-html="card.questionHtml" /></th>
              <td>{{ counts[card.id]?.known || 0 }}</td><td>{{ counts[card.id]?.unknown || 0 }}</td>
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
.flashcards { width: 100%; max-width: 880px; margin: 0 auto; padding: 20px 24px 32px; font-size: 16px; line-height: 1.75; }
.flashcards.card-only { min-height: 100dvh; display: flex; flex-direction: column; justify-content: center; }
.back { color: var(--vp-c-brand-1); text-decoration: underline; text-underline-offset: 4px; font-size: 14px; }
header { margin: 12px 0; }
h1 { font-size: clamp(24px, 4vw, 34px); font-weight: 700; line-height: 1.45; margin: 4px 0 6px; }
.eyebrow { display: block; font-size: 14px; font-weight: 600; color: var(--vp-c-text-2); }
.lead { color: var(--vp-c-text-2); }
.classification { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 10px; border: 0; padding: 0; margin: 0 0 12px; }
.classification legend { margin-bottom: 6px; font-weight: 600; }
.classification label { display: grid; gap: 4px; min-width: 0; font-size: 14px; }
.classification select { width: 100%; min-width: 0; min-height: 44px; border: 1px solid var(--vp-c-divider); border-radius: 8px; padding: 8px; color: var(--vp-c-text-1); background: var(--vp-c-bg); font: inherit; }
@media (max-width: 640px) {
  .classification { grid-template-columns: repeat(2, minmax(0, 1fr)); }

}
.summary { display: grid; grid-template-columns: auto minmax(0, 1fr); column-gap: 16px; row-gap: 4px; align-items: center; padding: 10px 16px; background: var(--vp-c-bg-soft); border: 1px solid var(--vp-c-divider); border-radius: 12px; }
.set-progress { grid-row: 1 / 3; }
.summary strong { font-size: 26px; color: var(--vp-c-brand-1); }
.mastery { grid-column: 2; grid-row: 2; display: grid; min-width: 0; gap: 6px; }
progress { display: block; width: 100%; height: 12px; border: 0; border-radius: 20px; overflow: hidden; background: var(--vp-c-divider); accent-color: var(--vp-c-brand-1); }
progress::-webkit-progress-bar { background: var(--vp-c-divider); }
progress::-webkit-progress-value { background: var(--vp-c-brand-1); }
progress::-moz-progress-bar { background: var(--vp-c-brand-1); }
.options { display: flex; flex-wrap: wrap; gap: 10px 16px; border: 0; padding: 0; margin: 12px 0 8px; }
.options legend { margin-bottom: 6px; font-weight: 600; }
.options label { display: flex; align-items: center; gap: 8px; cursor: pointer; flex-wrap: wrap; }
input[type="checkbox"] { width: 18px; height: 18px; accent-color: var(--vp-c-brand-1); }
.options select { min-height: 44px; border: 1px solid var(--vp-c-divider); border-radius: 8px; padding: 8px; color: var(--vp-c-text-1); background: var(--vp-c-bg); font: inherit; }
.card-anchors { height: 0; overflow: hidden; }
.practice-note, .practice-label { color: var(--vp-c-text-2); font-size: 14px; margin: 8px 0; }
.review-note { padding: 12px; background: var(--vp-c-brand-soft); border-radius: 8px; }
.finish-review { display: block; min-height: 44px; color: var(--vp-c-brand-1); text-decoration: underline; }
.study-note, .swipe-hint { color: var(--vp-c-text-2); font-size: 14px; margin: 8px 0; }
.swipe-hint { text-align: center; }
@media (hover: hover) and (pointer: fine) { .swipe-hint { display: none; } }
.position { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 4px 12px; color: var(--vp-c-text-2); font-size: 14px; margin-bottom: 6px; }
.key-guide { font-size: 12px; }
.chunk, .dependencies { margin: 6px 0; font-size: 14px; color: var(--vp-c-text-2); overflow-wrap: anywhere; }
.answer :deep(img) { display: block; max-width: 100%; height: auto; margin: 10px 0; }
.card-display { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 6px 20px 0; }
.card-display .question-number { padding-top: 0; }
.card-preferences { display: flex; align-items: center; justify-content: space-between; gap: 12px; padding: 0 0 8px; }
.display-options { display: flex; flex-direction: column; align-items: flex-end; gap: 4px; }
button.phonetic-toggle { min-height: 44px; padding: 6px 10px; font-size: 12px; line-height: 1.5; }
.answer.hide-phonetic :deep(.phonetic-reading) { display: none; }
button.display-toggle { display: inline-flex; align-items: center; justify-content: center; flex: none; width: 44px; min-height: 44px; padding: 10px; color: var(--vp-c-brand-1); }
.display-icon { display: block; font-size: 26px; line-height: 1; }
button.display-toggle, button.display-toggle:hover:not(:disabled) { background: var(--vp-c-bg); }
:global(html.wiki-card-only .VPNav), :global(html.wiki-card-only .VPLocalNav), :global(html.wiki-card-only .VPFooter), :global(html.wiki-card-only .analytics-preferences), :global(html.wiki-card-only .analytics) { display: none; }
:global(html.wiki-card-only .VPContent) { padding-top: 0; }
.swipe-area { touch-action: pan-y pinch-zoom; }
.card { border: 1px solid var(--vp-c-divider); border-radius: 16px; overflow: hidden; background: var(--vp-c-bg); }
button { font: inherit; color: var(--vp-c-text-1); cursor: pointer; border: 1px solid var(--vp-c-divider); border-radius: 8px; padding: 10px 18px; background: var(--vp-c-bg); min-height: 44px; }
button:hover:not(:disabled):not(.question) { background: var(--vp-c-bg-soft); }
button:disabled { opacity: .45; cursor: default; }
button:focus-visible, .question:focus-visible, a:focus-visible, input:focus-visible, select:focus-visible { outline: 3px solid var(--vp-c-brand-1); outline-offset: 4px; }
.question:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: -3px; }
.question { cursor: pointer; color: var(--vp-c-text-1); min-height: 44px; -webkit-user-select: text; user-select: text; display: block; width: 100%; border: 0; border-radius: 0; padding: 18px 20px; text-align: left; }
.prompt { display: block; margin: 8px 0 12px; min-height: 0; font-size: clamp(18px, 3vw, 23px); font-weight: 600; line-height: 1.7; overflow-wrap: anywhere; }
.answer { border-top: 1px solid var(--vp-c-divider); padding: 14px 20px; background: var(--vp-c-bg-alt); overflow-wrap: anywhere; }
.prompt :deep(a), .answer :deep(a) { color: var(--vp-c-brand-1); text-decoration: underline; text-underline-offset: 3px; }
.prompt :deep(a:focus-visible), .answer :deep(a:focus-visible) { outline: 3px solid var(--vp-c-brand-1); outline-offset: 3px; }
.answer :deep(p) { margin: 10px 0 0; }
:deep(code) { font-family: var(--vp-font-family-mono); font-size: .95em; border-radius: 4px; background: var(--vp-c-bg-soft); padding: 2px 5px; }
.answer :deep(pre) { max-width: 100%; white-space: pre-wrap; overflow-wrap: anywhere; padding: 12px; }
.controls { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; padding: 14px 20px; border-top: 1px solid var(--vp-c-divider); }
.controls button { display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 6px; min-height: 60px; padding: 10px 6px; font-size: 24px; line-height: 1; }
.control-caption { font-size: 12px; line-height: 1.4; }
.question-hint { display: block; color: var(--vp-c-text-2); font-size: 12px; line-height: 1.6; font-weight: 400; }
.controls button:disabled { pointer-events: none; }
button.primary { color: white; background: var(--vp-c-brand-1); border-color: var(--vp-c-brand-1); }
button.primary:hover:not(:disabled) { background: var(--vp-c-brand-2); }
.controls button, .controls button:hover:not(:disabled) { color: #234c3f; background: #fff; border-color: var(--vp-c-divider); }
.controls button.rating-pressed:not(:disabled) { background: #DFE4E1; }
.next-batch { width: 100%; margin-top: 10px; }
.references { margin-top: 8px; font-size: 14px; }
.references :deep(a) { color: var(--vp-c-brand-1); text-decoration: underline; }
.references :deep(.unavailable) { color: var(--vp-c-text-2); }
.empty { border: 1px solid var(--vp-c-divider); border-radius: 16px; padding: 20px; text-align: center; }
.empty h2 { font-size: 23px; font-weight: 600; }
.empty p { margin: 8px 0 12px; }
.notice { padding: 12px; margin-top: 10px; background: var(--vp-c-bg-soft); border-left: 4px solid var(--vp-c-brand-1); }
.history-actions { grid-column: 2; grid-row: 1; justify-self: end; display: grid; justify-items: end; gap: 4px; }
button.learned-link, button.counts-link { padding: 0; border: 0; min-height: 28px; background: transparent; color: var(--vp-c-brand-1); text-decoration: underline; font-size: 12px; }
.reset { max-width: 100%; min-height: 32px; display: inline-block; border: 1px solid var(--vp-c-brand-1); padding: 4px 8px; margin: 0; font-size: 12px; line-height: 1.5; text-align: right; color: white; background: var(--vp-c-brand-1); }
.reset:hover:not(:disabled) { background: var(--vp-c-brand-2); }
.history-modal { width: min(760px, calc(100vw - 28px)); max-height: calc(100dvh - 40px); margin: auto; padding: 20px; color: var(--vp-c-text-1); background: var(--vp-c-bg); border: 1px solid var(--vp-c-divider); border-radius: 14px; overflow: auto; overscroll-behavior: contain; }
.history-modal::backdrop { background: rgb(0 0 0 / .4); }
.modal-heading { display: flex; align-items: center; justify-content: space-between; gap: 12px; position: sticky; top: -20px; padding: 8px 0; background: var(--vp-c-bg); z-index: 1; }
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
  .flashcards { padding: 12px 14px 24px; }
  header { margin: 10px 0; }
  .summary { column-gap: 12px; padding: 10px 12px; }
  .question, .answer, .controls { padding: 12px 14px; }
  .card-display { padding: 6px 14px 0; }
  .prompt { margin: 6px 0 10px; }
}
</style>
