<script setup>
import QuestionDiagram from './QuestionDiagram.vue'
import { computed, ref } from 'vue'

const answer = ref()
const enlarged = ref(false)
const props = defineProps({ solution: Object, quiz: { type: Object, required: true }, id: { type: String, required: true } })
const emit = defineEmits(['grade'])
const selected = ref('')
const graded = ref(false)
const choice = computed(() => props.quiz.choices.find(item => item.key === selected.value))
const correct = computed(() => selected.value === props.quiz.correct)
const stages = computed(() => [props.quiz.before, choice.value?.style ?? props.quiz.before])
const delta = computed(() => {
  if (!choice.value || !props.quiz.kind) return ''
  const [before, after] = stages.value
  if (props.quiz.kind === 'flex') return before['justify-content'] + ' → ' + after['justify-content']
  const changes = ['margin', 'padding'].filter(key => before[key] !== after[key])
  return changes.length ? changes.map(key => (key === 'margin' ? '外側 ' : '内側 ') + before[key] + ' → ' + after[key]).join('　') : '余白の変化はありません'
})
function check() {
  if (!choice.value || graded.value) return
  graded.value = true
  if (answer.value) answer.value.open = true
  emit('grade', correct.value ? 'solved' : 'review')
}
function clearGrade() {
  enlarged.value = false
  graded.value = false
  if (answer.value) answer.value.open = false
}
function reset() {
  selected.value = ''
  clearGrade()
}
</script>

<template>
  <div class="quiz">
    <QuestionDiagram v-if="quiz.diagram" :spec="quiz.diagram" :choice="choice" :graded="graded" />
    <div v-else-if="quiz.kind" class="preview">
      <div class="stages">
        <figure v-for="(style, i) in stages" :key="i">
          <figcaption>{{ i === 0 ? '変更前' : '変更後' }}<span v-if="i && choice"> · {{ selected }}</span></figcaption>
          <div v-if="quiz.kind === 'box'" class="canvas" aria-hidden="true">
            <div class="outer"><div class="box" :style="style"><div class="box-content">内容</div></div></div>
          </div>
          <div v-else class="flex-line" :style="style" aria-hidden="true">
            <span v-for="n in 3" :key="n">{{ n }}</span>
          </div>
          <div v-if="quiz.kind === 'box'" class="values">
            <span class="outside">外側 {{ style.margin }}</span>
            <span class="inside">内側 {{ style.padding }}</span>
          </div>
          <code v-else>{{ style['justify-content'] }}</code>
        </figure>
      </div>
      <p role="status" class="delta">{{ delta || '選択肢を押すと、変更後の見本に反映されます。' }}</p>
    </div>
    <p v-if="quiz.kind === 'box'" class="legend-note">緑とオレンジは余白の位置を示す色です。</p>
    <fieldset>
      <legend>答えを1つ選んでください</legend>
      <div class="options">
        <label v-for="option in quiz.choices" :key="option.key"
          :class="{ active: selected === option.key, wrong: graded && !correct && selected === option.key }">
          <input type="radio" :name="id" v-model="selected" :value="option.key" @change="clearGrade" />
          <b>{{ option.key }}</b>
          <component class="choice-text" :is="quiz.kind ? 'code' : 'span'">{{ option.text }}</component>
        </label>
      </div>
    </fieldset>
    <div class="controls">
      <button class="reset" type="button" :disabled="!choice" @click="reset">選択を戻す</button>
      <button class="check" type="button" :disabled="!choice || graded" @click="check">答え合わせ</button>
    </div>
    <div aria-live="polite">
      <p v-if="graded" class="verdict" :class="{ retry: !correct }">
        <strong>{{ correct ? '○ 正解' : '× 不正解' }}</strong>
        {{ correct ? '「解けた」に記録しました。' : '「要復習」に記録しました。別の選択肢も試せます。' }}
      </p>
    </div>
    <details v-if="solution" ref="answer" class="solution">
      <summary>答え・解説を見る</summary>
      <div class="vp-doc" v-html="solution.answer" />
      <div class="vp-doc" :class="{ enlarged }" v-html="solution.explanation" />
      <button v-if="solution.explanation.includes('<img ')" type="button" class="zoom"
        :aria-pressed="enlarged" @click="enlarged = !enlarged">
        {{ enlarged ? '図を元の大きさに戻す' : '図を拡大する' }}
      </button>
      <small v-if="enlarged">図を左右にスクロールできます。</small>
    </details>
  </div>
</template>

<style scoped>
.solution { margin-top: 1rem; }
.solution summary { cursor: pointer; padding: .7rem 0; font-weight: 650; color: var(--vp-c-brand-1); }
.solution summary:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
.solution :deep(img) { max-width: 100%; height: auto; margin: auto; }
.solution .zoom { padding: .5rem .7rem; color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); }
.solution small { display: block; margin-top: .4rem; }
.solution .enlarged :deep(p:has(img)) { overflow-x: auto; }
.solution .enlarged :deep(p img) { width: max(54rem, 135%); max-width: none; }
.solution :deep(p:last-child) { margin-bottom: 0; }
.quiz { container-type: inline-size; margin-block: 1rem; }
.preview { padding: 1rem; background: var(--vp-c-bg-soft); border-radius: 1rem; }
.stages, .options { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .75rem; }
figure { margin: 0; text-align: center; border: 1px solid var(--vp-c-divider); border-radius: .8rem; padding: .8rem .45rem; background: white; }
figcaption { font-weight: 700; }
figure:last-child { border-color: var(--vp-c-brand-3); color: var(--vp-c-brand-1); }
.canvas { height: 204px; display: grid; place-items: center; }
.outer { display: flex; background: #ffdaa7; outline: 1px dashed #b47733; }
.box { box-sizing: content-box; border: 3px solid #e7b718; background: #98d9b5; }
.box-content { width: 84px; line-height: 32px; color: #223d3a; background: white; font-weight: 600; }
.values { display: flex; flex-wrap: wrap; justify-content: center; gap: .2rem .9rem; font-size: .85rem; color: var(--vp-c-text-1); }
.values span::before { content: ''; display: inline-block; width: .7rem; height: .7rem; margin-right: .3rem; border-radius: .15rem; }
.outside::before { background: #ffdaa7; }
.inside::before { background: #98d9b5; }
.flex-line { display: flex; width: 100%; margin: 1.2rem 0; border: 1px dashed #8aab9b; border-radius: .4rem; background: #eef5f0; padding-block: .4rem; }
.flex-line span { background: var(--vp-c-brand-1); color: white; width: min(18%, 2.7rem); padding: .28rem 0; border-radius: .35rem; }
.flex-line span:nth-child(2) { background: #86c6ad; color: #163932; }
.flex-line span:last-child { background: #f8cd8b; color: #69410f; }
.legend-note { text-align: center; margin-top: .35rem; color: var(--vp-c-text-2); font-size: .8rem; }
.delta { margin: .8rem 0 0; text-align: center; font-size: .9rem; font-weight: 600; }
fieldset { border: 0; min-width: 0; padding: 0; margin: 1.2rem 0 1rem; }
legend { padding: 0; margin-bottom: .6rem; font-weight: 650; }
label { position: relative; display: flex; align-items: center; gap: .7rem; min-height: 58px; padding: .75rem; border-radius: .75rem; border: 1px solid #c9d8cf; cursor: pointer; }
input { position: absolute; width: 1px; height: 1px; opacity: 0; }
b { display: grid; place-items: center; flex: none; width: 1.8rem; height: 1.8rem; border-radius: 50%; color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); }
.choice-text { min-width: 0; overflow-wrap: anywhere; text-align: left; }
code { font: 500 .91rem/1.55 var(--vp-font-family-mono); }
label:hover, label.active { border-color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); }
label.active { box-shadow: inset 0 0 0 1px var(--vp-c-brand-1); }
.active b { background: var(--vp-c-brand-1); color: white; }
label.wrong { border-color: #a24b27; box-shadow: inset 0 0 0 1px #a24b27; background: #fff3ea; }
.wrong b { background: #a24b27; }
.controls { display: flex; justify-content: flex-end; gap: .6rem; }
button { min-height: 46px; border-radius: .65rem; padding: .5rem 1.1rem; font-weight: 650; }
.reset { color: var(--vp-c-brand-1); }
.check { background: var(--vp-c-brand-1); color: white; min-width: 10rem; }
button:disabled { opacity: .52; cursor: default; }
button:focus-visible, label:has(input:focus-visible) { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
.verdict { margin-top: .9rem; padding: .8rem 1rem; border-radius: .65rem; background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); }
.verdict strong { margin-right: .5rem; }
.retry { background: #fff3ea; color: #823c1a; }
@media (prefers-reduced-motion: no-preference) {
  .box { transition: margin .23s, padding .23s; }
}
@container (max-width: 585px) {
  .preview { padding: .6rem; }
  .stages, .options { gap: .5rem; }
  .canvas { zoom: .71; }
  figure { font-size: .92rem; }
  .options { grid-template-columns: 1fr; }
  label { min-height: 48px; padding: .52rem .75rem; }
  button { flex: 1; padding-inline: .25rem; }
  .check { min-width: 0; }
}
@container (max-width: 430px) {
  .canvas { zoom: .49; }
  .box-content { font-size: 1.45rem; }
  .values { flex-direction: column; line-height: 1.45; }
  figure { padding: .55rem .1rem; }
  figure code { font-size: .8rem; }
}
@container (max-width: 290px) {
  .canvas { zoom: .4; }
  .box-content { font-size: 1.65rem; }
}
</style>
