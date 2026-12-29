<script setup>
import { computed, ref, watch } from 'vue'

const props = defineProps({ spec: Object, choice: Object, graded: Boolean })
const preview = computed(() => props.spec.padding !== undefined)
const figures = computed(() => {
  const { spec, choice, graded } = props
  if (preview.value) {
    if (!choice) return []
    return [
      { title: 'あなたの予想 ' + choice.key, guess: choice.prediction },
      graded ? { title: 'ブラウザの実測', padding: spec.padding } : null
    ]
  }
  return [{ title: '変更前' }, choice ? { title: '選んだ指定 ' + choice.key, ...choice.change } : null]
})
const panel = ref()
const distances = ref([])
const stageHeight = computed(() => 98 + Math.max(0, ...distances.value.map(row => row?.[2] ?? 0)))
// Only the prediction uses a spacer. Let the browser collapse the actual margins.
function measure(items) {
  const current = items.map((item, i) => {
    if (!item) return null
    const stage = panel.value.children[i].querySelector('.edge-stage')
    const [prior, parent] = stage.children
    const start = prior.getBoundingClientRect().bottom
    const top = parent.getBoundingClientRect().top
    const child = parent.firstElementChild.getBoundingClientRect().top
    return [top - start, child - top, child - start].map(Math.round)
  })
  distances.value = current
}
watch([figures, panel], ([items, container], _, onCleanup) => {
  if (!container) return
  // Workbook keeps inactive exercises mounted with v-show. Measure after reveal.
  function refresh() {
    if (container.offsetWidth) measure(items)
  }
  refresh()
  const observer = new ResizeObserver(refresh)
  observer.observe(container)
  onCleanup(() => observer.disconnect())
}, { flush: 'post' })
function parentStyle(item) {
  const padding = item.guess?.inside ?? item.padding ?? 0
  return {
    marginTop: (item.guess?.outside ?? item.margin ?? props.spec.parent) + 'px',
    paddingTop: padding + 'px',
    borderTopWidth: (item.top ?? 0) + 'px',
    borderBottomWidth: (item.bottom ?? 0) + 'px',
    '--padding': padding + 'px'
  }
}
</script>

<template>
  <div class="edge-diagram">
    <div class="condition">
      <span class="prior">前の要素</span>
      <span class="nest">親 {{ spec.parent }}px <span>子 {{ spec.child }}px</span></span>
    </div>
    <div class="guide">親と子の数値は上マージン。前の要素の下端を基準に比べます。</div>
    <div class="figures" ref="panel" role="status">
      <figure v-for="(item, i) in figures" :key="i">
        <template v-if="item">
          <figcaption>{{ item.title }}</figcaption>
          <div class="edge-stage" :style="{ minHeight: stageHeight + 'px', '--outside': (distances[i]?.[0] ?? 0) + 'px' }">
            <div class="prior">前の要素</div>
            <div class="parent" :class="{ guess: item.guess }" :style="parentStyle(item)">
              <div class="child" :style="{ marginTop: (item.guess ? 0 : spec.child) + 'px' }">子</div>
              <span>親</span>
            </div>
          </div>
          <div v-if="distances[i]" class="results">
            <div v-for="(label, k) in ['前 → 親', '親 → 子', '前 → 子']" :key="k">
              <span>{{ label }}</span><b>{{ distances[i][k] }}px</b>
            </div>
          </div>
          <small v-if="!item.guess">上パディング {{ item.padding || 0 }}px ／ {{ item.bottom ? '下' : '上' }}枠線 {{ item.bottom || item.top || 0 }}px</small>
        </template>
        <div v-else class="pending">{{ preview ? '答え合わせで実測結果を表示します。' : '選択すると変更後の配置を表示します。' }}</div>
      </figure>
    </div>
    <div v-if="!choice && preview" class="guide">A〜Dを選ぶと、予想した位置に親と子が並びます。</div>
  </div>
</template>

<style scoped>
.edge-diagram { color: #283b37; font-size: 14px; line-height: 1.6; }
.condition { display: flex; flex-wrap: wrap; gap: 8px; align-items: center; font-weight: 600; }
.condition span { display: inline-block; padding: 4px 9px; }
.prior { background: #e6f1f8; box-shadow: inset 0 0 0 1px #516d79; }
.nest { background: #e2f2e9; border: 1px solid #527468; }
.nest span { margin-left: 6px; background: white; border: 1px solid #527468; }
.guide { margin-top: 6px; }
.figures { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 205px), 1fr)); gap: 10px; }
figure { min-width: 0; margin: 10px 0 0; padding: 9px; text-align: center; background: #fafaf7; border-radius: 8px; }
figcaption { font-weight: bold; margin-bottom: 8px; }
.edge-stage { display: flow-root; font-weight: 600; background: linear-gradient(#fcebd9 calc(30px + var(--outside)), #fafaf7 0); }
.edge-stage .prior, .child { line-height: 30px; }
.parent { position: relative; background: linear-gradient(#e2f2e9 var(--padding), #fcebd9 var(--padding)); border: 0 solid #f2ed20; box-shadow: 0 0 0 1px #766f47; }
.parent.guess { background: #fcebd9; }
.parent::before { content: ""; position: absolute; inset: 0; outline: 1px dashed #48635a; outline-offset: -1px; }
.parent > span { display: block; line-height: 30px; background: white; }
.child { position: relative; background: white; margin-inline: 6%; box-shadow: inset 0 0 0 1px #28624f; }
.results { margin-top: 6px; font-variant-numeric: tabular-nums; }
.results > div { display: flex; justify-content: space-between; padding: 2px 6px; }
.results > div:last-child { background: #e2f2e9; font-weight: bold; }
small { display: block; margin-top: 6px; font-size: 13px; }
.pending { display: grid; place-items: center; height: 100%; border: 1px dashed #69877a; padding: 12px; }
</style>
