<script setup>
import WidthComparison from './WidthComparison.vue'
import ParentMargins from './ParentMargins.vue'
import ParentEdges from './ParentEdges.vue'
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue'

const props = defineProps({
  spec: { type: Object, required: true },
  choice: Object,
  graded: Boolean
})
const panel = ref()
const step = ref(0)
const measured = ref(null)
const actual = ref()
const playing = ref(false)
let timer
const labels = computed(() => props.spec.flex ? ['通常のブロック', '縦のFlex'] :
  props.spec.tops.map(value => '上余白 ' + value + 'px'))
const top = computed(() => props.spec.tops[props.spec.flex ? 0 : step.value])
const prediction = computed(() => props.choice?.gaps?.[step.value])
const stageHeight = computed(() => 81 + Math.max(69, ...props.spec.tops, props.spec.bottom,
  ...(props.choice?.gaps ?? []), props.spec.flex ? props.spec.bottom + top.value : 0))
const note = computed(() => {
  if (!props.choice) return 'A〜Dを選ぶと、予想した間隔で下の箱が動きます。'
  if (!props.graded || measured.value === null) return '条件を切り替えて、下の箱がいつ動くか見てみましょう。'
  const diff = prediction.value - measured.value
  return labels.value[step.value] + 'のとき、' + (diff === 0 ? '予想と実測が一致します。' :
    '予想の方が' + Math.abs(diff) + 'px' + (diff > 0 ? '広いです。' : '狭いです。'))
})
function stop() {
  clearInterval(timer)
  playing.value = false
}
function show(i) {
  stop()
  step.value = i
}
function play() {
  show(0)
  playing.value = true
  timer = setInterval(() => {
    step.value++
    if (step.value === labels.value.length - 1) stop()
  }, 1600)
}
watch(() => [props.choice, props.graded], () => {
  show(0)
  if (props.graded) nextTick(() => panel.value?.scrollIntoView({ block: 'nearest' }))
  if (props.spec.type === 'gaps' && props.choice && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) play()
})
watch([step, () => props.graded], async () => {
  measured.value = null
  if (!props.graded || props.spec.type !== 'gaps') return
  await nextTick()
  if (!actual.value) return
  const [upper, lower] = actual.value.children
  measured.value = Math.round(lower.getBoundingClientRect().top - upper.getBoundingClientRect().bottom)
})
onBeforeUnmount(stop)
function cardStyle(i) {
  if (props.choice?.card !== i) return {}
  const { edge } = props.choice
  const size = props.spec.size + 'px'
  return { [edge]: edge.startsWith('padding') ? 'calc(var(--inset) + ' + size + ')' : size }
}
const cardGap = computed(() => props.choice?.edge === (props.choice?.card === 0 ? 'marginRight' : 'marginLeft') ? props.spec.size : 0)
const paint = computed(() => ({
  '--inside': props.spec.padding + 'px', '--outside': props.spec.margin + 'px',
  '--red': '#d34a41'
}))
</script>

<template>
  <div ref="panel" class="diagram">
    <WidthComparison v-if="spec.type === 'nestedWidth' || spec.type === 'spanWidth'" :spec="spec" :choice="choice" :graded="graded" />
    <ParentMargins v-else-if="spec.type === 'parent'" :spec="spec" :choice="choice" :graded="graded" />
    <ParentEdges v-else-if="spec.type === 'parentEdges'" :spec="spec" :choice="choice" :graded="graded" />
    <template v-else-if="spec.type === 'gaps'">
      <div class="line">
        <strong>{{ spec.flex ? '下余白' + spec.bottom + 'px・上余白' + top + 'pxで固定' : '上の箱の下余白は' + spec.bottom + 'pxで固定' }}</strong>
        <button type="button" class="play" @click="playing ? stop() : play()">{{ playing ? '■ 停止' : '▶ 順に見る' }}</button>
      </div>
      <div class="steps" role="group" aria-label="条件を切り替える">
        <button v-for="(text, i) in labels" :key="i" type="button" :aria-pressed="step === i" @click="show(i)">{{ text }}</button>
      </div>
      <div class="plots" :style="{ '--stage': stageHeight + 'px' }">
        <figure>
          <figcaption>{{ choice ? 'あなたの予想 ' + choice.key : '余白の指定' }}</figcaption>
          <div class="stage">
            <div class="box">上の箱</div>
            <div v-if="choice" v-show="prediction !== 0" class="gap predicted" :style="{height: prediction + 'px'}"></div>
            <div v-else class="guide">↓ 下に {{ spec.bottom }}px<br><b>間隔は？</b><br>↑ 上に {{ top }}px</div>
            <div class="box lower">下の箱</div>
          </div>
          <strong v-if="choice">予想 {{ prediction }}px</strong>
        </figure>
        <figure>
          <figcaption>ブラウザの実測</figcaption>
          <template v-if="graded">
            <div class="stage">
              <div ref="actual" class="pair" :class="{ flexed: spec.flex && step === 1 }">
                <div class="box" :style="{ marginBottom: spec.bottom + 'px' }">上の箱</div>
                <div class="box lower" :style="{ marginTop: top + 'px' }">下の箱</div>
              </div>
              <div v-show="measured > 0" class="gap measured" :style="{ height: measured + 'px' }"></div>
            </div>
            <strong>実測 {{ measured }}px</strong>
          </template>
          <div v-else class="cover"><b>？</b>答え合わせで<br>表示します</div>
        </figure>
      </div>
      <p role="status">{{ note }}</p>
    </template>
    <template v-else-if="spec.type === 'cards'">
      <div class="plots cards">
        <figure v-for="after in [false, true]" :key="String(after)">
          <figcaption>{{ after ? (choice ? '変更後 ' + choice.key : '変更後') : '変更前' }}</figcaption>
          <div class="row">
            <div v-for="(label, i) in ['左', '右']" :key="i" class="card" :style="after ? cardStyle(i) : {}"><span>{{ label }}</span></div>
          </div>
        </figure>
      </div>
      <p>黄色は枠線、緑は内側、オレンジは外側の余白です。</p>
      <p role="status">{{ choice ? '枠線の間隔は 0px → ' + cardGap + 'px' : '選択肢を押すと、余白を足した場所が変わります。' }}</p>
    </template>
    <template v-else-if="spec.type === 'paint'">
      <div class="plots" :style="paint">
        <figure>
          <figcaption>{{ choice ? 'あなたの予想 ' + choice.key : '余白の位置' }}</figcaption>
          <div class="swatch">
            <div class="paper" :class="{ guidePaint: !choice, painted: ['外', '両方'].includes(choice?.area) }">
              <div class="frame" :class="{painted: ['内', '両方'].includes(choice?.area)}"><span>内容</span></div>
            </div>
          </div>
        </figure>
        <figure>
          <figcaption>実際の背景色</figcaption>
          <div v-if="graded" class="swatch"><div class="paper"><div class="frame painted"><span>内容</span></div></div></div>
          <div v-else class="cover"><b>？</b>答え合わせで<br>表示します</div>
        </figure>
      </div>
      <p>黄色い枠の内側は {{ spec.padding }}px、外側は {{ spec.margin }}px です。</p>
      <p role="status">{{ choice ? '予想 ' + choice.key + '　' + choice.text : '選択肢を押して、赤く見える範囲を予想しましょう。' }}</p>
    </template>
  </div>
</template>

<style scoped>
.diagram { scroll-margin-block: calc(var(--wiki-offset, 100px) + 10px) 12px; padding: 14px; border: 1px solid #c5d8ce; border-radius: 14px; background: white; color: #203d36; font-size: 14px; line-height: 1.55; }
.line, .steps { display:flex; align-items:center; gap:6px; }
.line { flex-wrap:wrap; justify-content:space-between; }
.steps { margin: 10px 0 14px; }
button { min-height: 44px; cursor:pointer; font:inherit; font-weight:700; color:var(--vp-c-brand-1); border:1px solid #96b4a7; padding:5px 3px; border-radius:8px; }
button:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.play { background:#edf5f1; padding-inline:9px; border:none; min-height:36px; }
.steps button { flex:1; }
.steps button[aria-pressed=true] { background:var(--vp-c-brand-1); color:white; }
.plots { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:10px; }
figure { margin:0; padding:10px 7px; background:#f5f8f6; border-radius:10px; text-align:center; }
figcaption { margin-bottom:9px; font-weight:700; }
.stage { position:relative; display:flow-root; max-width:250px; margin:auto; height:var(--stage); }
.pair { display:flow-root; }
.flexed { display:flex; flex-direction:column; }
.box { height:36px; line-height:32px; font-weight:700; border:2px solid #38617a; background:#e6f1f8; color:#295870; border-radius:6px; }
.lower { border-color:#87552b; color:#764620; background:#fcebd9; }
.gap { position:relative; background:#dff2e7; }
.gap::before { content:""; position:absolute; inset:0 auto 0 50%; width:10px; transform:translateX(-50%); background:linear-gradient(#25634e,#25634e) center/1px 100% no-repeat; border-block:1px solid #25634e; }
.measured { position:absolute; top:36px; left:0; right:0; }
.guide { line-height:23px; }
.cover { display:grid; place-content:center; min-height:124px; height:calc(100% - 32px); color:#506b61; background:repeating-linear-gradient(135deg,transparent 0 5px,#e9efec 5px 7px); border-radius:7px; }
.cover b { font-size:1.45rem; }
p { margin:9px 0 0; text-align:center; }
p[role=status] { font-weight:600; color:var(--vp-c-brand-1); }
.row { display:flex; width:max-content; margin:16px auto; background:#ffdaa7; }
.card { background:#98d9b5; border:3px solid #dbab0f; --inset:8px; padding:var(--inset); }
.card span, .frame span { display:grid; place-items:center; background:white; line-height:30px; font-weight:600; min-width:35px; }
.swatch { display:grid; place-items:center; min-height:160px; }
.paper { display:flow-root; outline:1px dashed #7a9085; background:white; }
.frame { padding:var(--inside); margin:var(--outside); border:4px solid #edbd17; background:white; }
.frame span { width:50px; }
.guidePaint { background:#ffdaa7; }
.guidePaint .frame { background:#98d9b5; }
.painted { background:var(--red); }
@media(prefers-reduced-motion:no-preference) {
  .predicted { transition:height .22s; }
  .card { transition:padding .22s, margin .22s; }
}
@container(max-width:530px){
  .diagram { padding:9px; font-size:13px; }
  .plots { gap:6px; }
  figure { padding:9px 4px; }
  .cards { grid-template-columns:1fr; }
  .row { margin:6px auto; }
  .swatch { zoom:.67; }
  .frame span { font-size:16px; }
}
@container(max-width:385px) {
  .swatch { zoom:.56; }
  .frame span { font-size:19px; }
  .steps { gap:4px; }
  .steps button { padding-inline:1px; }
}
@container(max-width:290px) {
  .diagram { padding:6px; font-size:12px; }
  .swatch { zoom:.43; }
}
</style>
