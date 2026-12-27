<script setup>
import { computed, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useData, useRouter, withBase } from 'vitepress'
import ProgressDialog from './ProgressDialog.vue'
import ChoiceExercise from './ChoiceExercise.vue'
import { progress, statusLabels } from './workbook-state.mjs'
import { useExerciseResults } from './use-exercise-results.mjs'

const { frontmatter: book, page } = useData()
const router = useRouter()
const chapter = computed(() => book.value.chapter)
const questions = computed(() => book.value.exercises ?? [])
const subjects = computed(() => book.value.subjects ?? [])
const purposes = computed(() => [...new Set(subjects.value.map(item => item.purpose))])
const subject = ref('')
const purpose = computed(() => subjects.value.find(item => item.dir === subject.value)?.purpose)
const choices = computed(() => subjects.value.filter(item => item.purpose === purpose.value))
const chapters = computed(() => book.value.chapters.filter(item => item.subject === subject.value))
const ids = computed(() => chapter.value?.ids ?? chapters.value.flatMap(item => item.ids))
const { results, notice, rate, rateMany } = useExerciseResults()
const progressDialog = ref()
const scope = computed(() => chapter.value?.title ?? choices.value.find(item => item.dir === subject.value)?.name)
const progressItems = computed(() => {
  const titles = book.value.titles ?? Object.fromEntries(questions.value.map(item => [item.id, item.title]))
  return (chapter.value ? [chapter.value] : chapters.value).flatMap(group =>
    group.ids.map((id, i) => ({
      id, group: group.title, title: (i + 1) + '. ' + titles[id], status: results.value[id] || 'new'
    })))
})
const totals = computed(() => progress(ids.value, results.value))
const position = ref(0)
const current = computed(() => questions.value[position.value])
const heading = ref()
const drafts = ref({})
const disclosures = [
  ['hint', 'ヒント'], ['answer', '解答例'], ['explanation', '解説'],
  ['criteria', '正解の判断基準'], ['reference', '関連記事']
]

function chooseSubject(dir) {
  subject.value = dir
  if (chapter.value) {
    const first = chapters.value[0]
    router.go(withBase(first?.link ?? book.value.home))
  }
}

function readHash() {
  const id = window.location.hash.slice(1).toUpperCase()
  const index = questions.value.findIndex(item => item.id === id)
  position.value = index < 0 ? 0 : index
}

async function move(index) {
  if (!questions.value[index]) return
  position.value = index
  window.history.replaceState(window.history.state, '', '#' + current.value.id.toLowerCase())
  await nextTick()
  heading.value?.focus({ preventScroll: true })
  heading.value?.scrollIntoView({ block: 'start' })
}

watch(() => page.value.relativePath, () => {
  subject.value = chapter.value?.subject ?? subjects.value[0]?.dir
  position.value = 0
  drafts.value = {}
  if (heading.value) readHash()
}, { immediate: true })
onMounted(() => {
  readHash()
  window.addEventListener('hashchange', readHash)
})
onUnmounted(() => {
  window.removeEventListener('hashchange', readHash)
})
</script>

<template>
  <section class="workbook" aria-labelledby="workbook-title">
    <header>
      <h1 id="workbook-title">問題集</h1>
      <a v-if="chapter" :href="withBase(book.home)">問題集一覧へ</a>
    </header>
    <div class="filters">
      <label>用途
        <select :value="purpose" @change="chooseSubject(subjects.find(item => item.purpose === $event.target.value).dir)">
          <option v-for="name in purposes" :key="name">{{ name }}</option>
        </select>
      </label>
      <label>技術分野
        <select :value="subject" @change="chooseSubject($event.target.value)">
          <option v-for="item in choices" :key="item.dir" :value="item.dir">{{ item.name }}</option>
        </select>
      </label>
      <label>学習範囲
        <select :value="chapter?.link ?? book.home" :disabled="!chapters.length" @change="router.go(withBase($event.target.value))">
          <option :value="book.home">{{ chapters.length ? 'すべての章' : '準備中' }}</option>
          <option v-for="item in chapters" :key="item.link" :value="item.link">{{ item.title }}</option>
        </select>
      </label>
    </div>

    <div v-if="!ids.length" class="empty">
      <svg viewBox="0 0 48 48" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true">
        <path d="M24 13Q16 7 4 10v27q11-3 20 3 9-6 20-3V10q-12-3-20 3v27M10 18l9 1m-9 6 9 1m10-4 3 3 7-8"/>
      </svg>
      <h2>{{ chapter?.title || choices.find(item => item.dir === subject)?.name }}の問題は準備中です</h2>
      <p>問題が追加されると、ここから練習できます。</p>
    </div>
    <template v-else>
      <button class="summary" type="button" aria-haspopup="dialog" @click="progressDialog.open()">
        <span class="summary-top"><strong>達成率 {{ totals.percent }}%</strong><span>{{ totals.solved }} / {{ ids.length }} 問</span></span>
        <progress :value="totals.solved" :max="ids.length" aria-label="解けた問題数" />
        <span>解けた {{ totals.solved }}　 要復習 {{ totals.review }}　 未挑戦 {{ totals.fresh }}</span>
      </button>
      <ProgressDialog ref="progressDialog" workbook :scope="scope" :items="progressItems" :notice="notice"
        @change="rateMany" />
      <p v-if="notice" role="alert">{{ notice }}</p>
      <template v-if="!chapter">
        <h2>章を選んで練習する</h2>
        <a v-for="item in chapters" :key="item.link" class="chapter-link" :href="withBase(item.link)">
          <strong>{{ item.title }}</strong>
          <span>{{ progress(item.ids, results).solved }} / {{ item.ids.length }} 問　→</span>
        </a>
      </template>
      <template v-else-if="current">
        <div class="question-nav">
          <label>問題 {{ position + 1 }} / {{ questions.length }}
            <select aria-label="問題を選ぶ" :value="position" @change="move(Number($event.target.value))">
              <option v-for="(item, i) in questions" :key="item.id" :value="i">
                {{ i + 1 }}. {{ item.title }}（{{ statusLabels[results[item.id] || 'new'] }}）
              </option>
            </select>
          </label>
        </div>
        <div ref="heading" tabindex="-1" class="question">
          <article v-for="(item, i) in questions" v-show="position === i" :key="item.id" :id="item.id.toLowerCase()">
            <h2>{{ item.title }}</h2>
            <div class="vp-doc" v-html="item.question" />
            <template v-for="[field, label] in [['requirements', '達成条件'], ['example', '完成見本'], ['initial', '初期コード']]" :key="field">
              <template v-if="item[field]">
                <h3>{{ label }}</h3>
                <div class="vp-doc" v-html="item[field]" />
              </template>
            </template>
            <ChoiceExercise v-if="item.quiz" :quiz="item.quiz" :solution="item" :id="item.id" :key="position === i"
              @grade="rate(item.id, $event)" />
            <label v-else class="draft">自分の解答
              <textarea v-model="drafts[item.id]" rows="4" spellcheck="false" placeholder="コードや考え方を書く（任意）" />
              <small>入力した内容はこのページを離れると消えます。</small>
            </label>
            <div class="solutions" :key="position === i">
              <template v-for="[field, label] in disclosures" :key="field">
                <details v-if="item[field] && !(item.quiz && ['answer', 'explanation'].includes(field))">
                  <summary>{{ label }}</summary>
                  <div class="vp-doc" v-html="item[field]" />
                </details>
              </template>
            </div>
          </article>
        </div>
        <div v-if="!current.quiz" class="rating">
          <button type="button" :aria-pressed="results[current.id] === 'review'" @click="rate(current.id, 'review', true)">もう一度</button>
          <button type="button" :aria-pressed="results[current.id] === 'solved'" @click="rate(current.id, 'solved', true)">解けた</button>
        </div>
        <nav aria-label="問題の移動">
          <button type="button" :disabled="position === 0" @click="move(position - 1)">← 前の問題</button>
          <button v-if="position + 1 < questions.length" type="button" @click="move(position + 1)">次の問題 →</button>
          <a v-else :href="withBase(book.home)">章を選ぶ →</a>
        </nav>
      </template>
    </template>
  </section>
</template>

<style scoped>
.workbook {
  max-width: calc(50rem + 2 * var(--wiki-header-gap));
  margin: auto;
  padding: 2rem var(--wiki-header-gap) 4rem;
  line-height: 1.75;
  overflow-wrap: anywhere;
}
header, nav, .summary-top, .chapter-link, .question-nav {
  display: flex; align-items: center; justify-content: space-between; gap: 1rem;
}
h1 { font-size: clamp(1.65rem, 3vw, 2.1rem); font-weight: 750; }
h2 { font-size: 1.35rem; margin: 1.4rem 0 .85rem; font-weight: 700; }
h3 { font-weight: 700; margin: 1.25rem 0 .4rem; }
a, nav button, summary { color: var(--vp-c-brand-1); font-weight: 600; }
a:hover, nav button:enabled:hover { text-decoration: underline; }
.filters { display: grid; grid-template-columns: 1fr 1fr 1.45fr; gap: .85rem; margin: 1.15rem 0; }
label { min-width: 0; display: block; font-size: .9rem; font-weight: 600; }
select, .rating button, .chapter-link {
  border: 1px solid var(--vp-c-divider); border-radius: .65rem; min-height: 46px;
  padding: .55rem .75rem; background: white; color: var(--vp-c-text-1);
}
select { width: 100%; display: block; appearance: auto; margin-top: .28rem; font-size: 1rem; font-weight: 400; text-overflow: ellipsis; }
select:disabled { color: var(--vp-c-text-2); background: var(--vp-c-bg-soft); }
.summary, .empty { border-radius: 1rem; padding: 1rem 1.25rem; background: var(--vp-c-brand-soft); }
.summary { display: block; width: 100%; text-align: left; }
.summary:hover { box-shadow: inset 0 0 0 1px var(--vp-c-brand-2); }
.summary strong { color: var(--vp-c-brand-1); font-size: 1.1rem; }
.summary span, .empty p, .chapter-link span { color: var(--vp-c-text-2); font-size: .9rem; }
progress { appearance: none; border: 0; border-radius: 1rem; background: #d3e2d8; display: block; margin: .6rem 0; width: 100%; height: .55rem; accent-color: var(--vp-c-brand-1); }
progress::-moz-progress-bar { background: var(--vp-c-brand-1); border-radius: 1rem; }
progress::-webkit-progress-bar { background: #d3e2d8; border-radius: 1rem; }
progress::-webkit-progress-value { background: var(--vp-c-brand-1); border-radius: 1rem; }
.empty { padding-block: 3.5rem; text-align: center; }
.empty svg { margin: auto; color: var(--vp-c-brand-1); }
.empty h2 { margin: .8rem 0 .25rem; }
.chapter-link { margin: .7rem 0; padding: 1.15rem; }
.chapter-link span { flex-shrink: 0; }
.chapter-link:hover { background: var(--vp-c-bg-soft); }
.question-nav { margin: 1.6rem 0 1.3rem; align-items: end; }
.question-nav label { flex: 1; }
.draft { margin-top: 1.35rem; }
.draft textarea {
  width: 100%; display: block; min-height: 6rem; resize: vertical; margin: .4rem 0;
  padding: .8rem 1rem; line-height: 1.65; border-radius: .7rem; border: 1px solid #bacdc2;
  font: 400 1rem/1.65 var(--vp-font-family-mono); background: var(--vp-c-bg-soft);
}
.draft small { color: var(--vp-c-text-2); font-size: .8rem; font-weight: 400; }
.question, article { scroll-margin-top: calc(var(--wiki-offset) + 1rem); }
.question:focus { outline: none; }
.vp-doc :deep(pre) { padding: 1rem; line-height: 1.55; border-radius: .7rem; overflow-x: auto; background: #19342e; color: #f4fbf6; }
.vp-doc :deep(pre code) { color: inherit; font-size: .9rem; }
.solutions { margin: 1.5rem 0; border-block: 1px solid var(--vp-c-divider); }
details + details { border-top: 1px solid var(--vp-c-divider); }
summary { cursor: pointer; padding: .9rem .25rem; }
details .vp-doc { padding: 0 .5rem .65rem; }
.rating { display: grid; grid-template-columns: 1fr 1fr; gap: .8rem; }
.rating button { border-color: var(--vp-c-brand-1); color: var(--vp-c-brand-1); font-weight: 650; }
.rating button:last-child { background: var(--vp-c-brand-1); color: white; }
.rating button:hover { filter: brightness(.94); }
.rating button[aria-pressed=true]::before { content: '✓ '; }
nav { margin-top: 1rem; }
nav button, nav a { padding-block: .6rem; }
nav button:disabled { opacity: .45; cursor: default; }
:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
@media (max-width: 640px) {
  .workbook { padding-top: 1.2rem; }
  .filters { grid-template-columns: 1fr 1fr; gap: .6rem; }
  .filters label:last-child { grid-column: 1 / -1; }
  .summary, .chapter-link { padding: .8rem; }
  .summary span { font-size: .82rem; }
  .question-nav { gap: .5rem; margin: 1.2rem 0; }
  h2 { font-size: 1.2rem; }
}
</style>
