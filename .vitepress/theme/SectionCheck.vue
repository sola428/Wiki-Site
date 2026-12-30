<script setup>
import { computed, nextTick, ref } from 'vue'
import { withBase } from 'vitepress'
import ChoiceExercise from './ChoiceExercise.vue'
import { statusLabels } from './workbook-state.mjs'
import { useExerciseResults } from './use-exercise-results.mjs'

const props = defineProps({ questions: { type: Array, required: true } })
const { results, notice, rate } = useExerciseResults()
const position = ref(0)
const active = computed(() => props.questions[position.value])
const shown = ref(false)
const panel = ref()
const heading = ref()
const solved = computed(() => props.questions.filter(q => results.value[q.id] === 'solved').length)

async function move(index) {
  position.value = index
  await nextTick()
  heading.value.focus({ preventScroll: true })
  panel.value.scrollIntoView({ block: 'start' })
}
</script>

<template>
  <details class="section-check" ref="panel" @toggle="shown = shown || $event.target.open">
    <summary>
      <strong>理解度チェック（{{ questions.length }}問）</strong>
      <span v-if="solved">正解 {{ solved }} / {{ questions.length }}</span>
    </summary>
    <div v-if="shown" class="practice">
      <nav aria-label="理解度チェックの問題">
        <button v-for="(question, i) in questions" :key="question.id" type="button"
          :aria-current="position === i ? 'step' : undefined" @click="move(i)">
          問{{ i + 1 }}<small>{{ statusLabels[results[question.id] || 'new'] }}</small>
        </button>
      </nav>
      <div :key="active.id">
        <h2 ref="heading" tabindex="-1">{{ active.title }}</h2>
        <div class="vp-doc" v-html="active.question" />
        <template v-for="[field, label] in [['requirements', '達成条件'], ['example', '完成見本'], ['initial', '初期コード']]" :key="field">
          <template v-if="active[field]">
            <strong>{{ label }}</strong>
            <div class="vp-doc" v-html="active[field]" />
          </template>
        </template>
        <details v-if="active.hint">
          <summary>ヒント</summary>
          <div class="vp-doc" v-html="active.hint" />
        </details>
        <ChoiceExercise :quiz="active.quiz" :id="active.id" :solution="active" @grade="rate(active.id, $event)" />
        <p v-if="notice" role="alert">{{ notice }}</p>
      </div>
      <div class="more">
        <a :href="withBase(active.link)">問題集で開く</a>
        <button v-if="position + 1 < questions.length" type="button" @click="move(position + 1)">次の問題 →</button>
        <button v-else type="button" @click="panel.open = false; panel.querySelector('summary').focus()">閉じる</button>
      </div>
    </div>
  </details>
</template>

<style scoped>
.section-check {
  margin: 0 0 2rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: .85rem;
  overflow-wrap: anywhere;
  scroll-margin-top: calc(var(--wiki-offset) + 1rem);
}
summary, button, a { cursor: pointer; color: var(--vp-c-brand-1); font-weight: 650; }
summary { padding-block: .7rem; }
.section-check > summary { padding: 1rem; background: var(--vp-c-brand-soft); border-radius: .8rem; }
.section-check > summary:hover > strong { text-decoration: underline; text-underline-offset: 4px; }
.section-check[open] > summary { border-radius: .8rem .8rem 0 0; }
summary span { font-size: .85rem; margin-left: .5rem; white-space: nowrap; }
.practice { padding: clamp(.75rem, 3vw, 1.35rem); }
nav, .more { display: flex; gap: .5rem; align-items: center; flex-wrap: wrap; }
nav button {
  display: flex; align-items: center; justify-content: center; gap: .35rem; flex-wrap: wrap;
  min-height: 44px; padding: .45rem .7rem; border: 1px solid var(--vp-c-divider); border-radius: .55rem;
}
nav button[aria-current] { background: var(--vp-c-brand-1); color: white; }
small { font-size: .78rem; font-weight: 500; }
h2 { font-size: 1.2rem; line-height: 1.5; font-weight: 700; margin-top: 1.15rem; }
h2:focus { outline: none; }
.more { border-top: 1px solid var(--vp-c-divider); padding-top: .65rem; justify-content: space-between; }
.more > * { padding: .65rem 0; }
button:hover, a:hover { text-decoration: underline; }
:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
@media (max-width: 540px) {
  nav button { flex: 1; flex-direction: column; padding: .45rem .25rem; line-height: 1.2; }
  .more { font-size: .9rem; }
  .section-check > summary { padding: .9rem .65rem; }
}
@media print { .section-check { display: none; } }
</style>
