<script setup>
import { computed, onMounted, onBeforeUnmount, ref } from 'vue'

const props = defineProps({
  spec: { type: Object, required: true },
  choice: Object,
  graded: Boolean
})
const nested = computed(() => props.spec.type === 'nestedWidth')
const labels = computed(() => nested.value ? ['親', '子'] : ['inline', 'inline-block'])
const probe = ref()
const initial = ref([])
const measured = ref([])
let observer

// Keep the example at its CSS width even when the diagram is drawn to a smaller scale.
function measure() {
  const widths = Array.from(probe.value.querySelectorAll('[data-sample]'),
    node => Math.round(node.getBoundingClientRect().width * 10) / 10)
  if (!widths[0]) return
  initial.value = widths.slice(0, -2)
  measured.value = widths.slice(-2)
}
onMounted(() => {
  measure()
  observer = new ResizeObserver(measure)
  observer.observe(probe.value)
  // Inline spans do not fire resize events. The inline-block mirrors the same font.
  const sample = probe.value.querySelector('.auto-block')
  if (sample) observer.observe(sample)
})
onBeforeUnmount(() => observer?.disconnect())

const rows = computed(() => {
  const items = []
  if (!nested.value) items.push({ label: '変更前 · auto', values: initial.value })
  if (props.choice) {
    const values = nested.value ? props.choice.prediction :
      props.choice.prediction.map((fixed, i) => fixed ? props.spec.width : initial.value[i])
    items.push({ label: 'あなたの予想 ' + props.choice.key, values, predicted: true })
  }
  if (props.graded) items.push({ label: 'ブラウザーの実測', values: measured.value, result: true })
  return items
})
</script>

<template>
  <div class="width-comparison">
    <div class="clip" aria-hidden="true">
      <div ref="probe" :style="{ width: spec.outer + 'px' }">
        <div v-if="nested" data-sample :style="{ maxWidth: spec.max + 'px' }">
          <div data-sample :style="{ width: spec.percent + '%' }">子</div>
        </div>
        <template v-else>
          <div v-for="width in ['auto', spec.width + 'px']" :key="width">
            <div><span data-sample style="display: inline" :style="{ width }">見本</span></div>
            <div><span data-sample style="display: inline-block" :class="{ 'auto-block': width === 'auto' }" :style="{ width }">見本</span></div>
          </div>
        </template>
      </div>
    </div>
    <div class="scale">
      <strong>{{ nested ? '外側' : '行の幅' }} {{ spec.outer }}px</strong>
      <span v-if="nested">親の上限 {{ spec.max }}px · 子 {{ spec.percent }}%</span>
      <span v-else>「見本」 · auto → {{ spec.width }}px</span>
    </div>
    <div class="ruler" aria-hidden="true"></div>
    <div aria-live="polite">
      <div v-for="row in rows" :key="row.label" class="plot" :class="{ predicted: row.predicted, result: row.result }">
        <strong>{{ row.label }}</strong>
        <div v-for="(label, i) in labels" :key="label" class="line">
          <span>{{ label }}</span>
          <span class="track" aria-hidden="true">
            <span v-if="row.values[i]" class="bar" :style="{ width: row.values[i] / spec.outer * 100 + '%' }"></span>
          </span>
          <span class="value">{{ row.values[i] ? row.values[i] + 'px' : '…' }}</span>
        </div>
      </div>
      <p v-if="!choice">A〜Dを選ぶと、予想した幅が破線で表示されます。</p>
      <p v-else-if="!graded">答え合わせで、予想と実際の幅を比べられます。</p>
    </div>
  </div>
</template>

<style scoped>
.clip { position: absolute; width: 0; height: 0; overflow: hidden; visibility: hidden; font-size: 16px; white-space: nowrap; }
.clip * { margin: 0; padding: 0; border: 0; }
.scale { display: flex; justify-content: space-between; gap: .15rem .8rem; flex-wrap: wrap; }
.ruler { height: 7px; margin-block: .35rem; border: solid #779285; border-width: 0 1px 1px; }
.plot { margin-top: .55rem; border-radius: .6rem; background: #f4f7f5; padding: .5rem .7rem; }
.plot.result { background: #ecf7f1; }
.line { display: grid; grid-template-columns: 6em 1fr 4.6em; align-items: center; gap: .6em; margin-top: .25rem; }
.value { text-align: right; font-variant-numeric: tabular-nums; }
.track, .bar { display: block; height: 1.1em; border-radius: 3px; }
.track { background: white; outline: 1px solid #d3ded9; }
.bar { border: 2px solid #476a80; background: #dcecf6; }
.line:last-child .bar { border-color: #28624f; background: #ccebdc; }
.predicted .bar { border-style: dashed; }
p { margin: .65rem 0 0; color: #496457; }
@container (max-width: 420px) {
  .line { grid-template-columns: 1fr auto; gap: .15rem; margin-top: .35rem; }
  .track { grid-row: 2; grid-column: 1 / -1; height: .85em; }
  .bar { height: 100%; }
}
</style>
