<script setup>
import { computed, ref, watchPostEffect } from 'vue'

const props = defineProps({ spec: Object, choice: Object, graded: Boolean })
const actual = ref()
const measured = ref()
const prediction = computed(() => props.choice?.prediction)

// Only the prediction uses padding. Let the browser lay out the actual blocks.
watchPostEffect(() => {
  if (!actual.value || !props.graded) {
    measured.value = null
    return
  }
  const [prior, parent] = actual.value.children
  const top = parent.getBoundingClientRect().top
  measured.value = {
    child: props.spec.child,
    outside: Math.round(top - prior.getBoundingClientRect().bottom),
    inside: Math.round(parent.firstElementChild.getBoundingClientRect().top - top)
  }
})
</script>

<template>
  <div class="parent-margins">
    <strong>上マージンの指定</strong>
    <div class="conditions">
      <span class="prior">前の要素 0px</span>
      <span class="parent">親 {{ spec.parent }}px <span class="child">子 {{ spec.child }}px</span></span>
    </div>
    <div v-if="choice" class="compare" role="status">
      <figure v-for="(value, i) in [prediction, measured]" :key="i">
        <figcaption>{{ i ? 'ブラウザの実測' : 'あなたの予想 ' + choice.key }}</figcaption>
        <div v-if="!i" class="stage">
          <div class="prior">前の要素</div>
          <div class="parent" :style="{ marginTop: value.outside + 'px' }">
            <div class="inner" :style="{ height: value.inside + 'px' }"></div>
            <div class="child">子</div>親
          </div>
        </div>
        <div v-else-if="graded" class="stage">
          <div :ref="el => actual = el">
            <div class="prior">前の要素</div>
            <div class="parent" :style="{ marginTop: spec.parent + 'px' }">
              <div class="child" :style="{ marginTop: spec.child + 'px' }">子</div>親
            </div>
          </div>
        </div>
        <div v-else class="pending">答え合わせで<br>表示します</div>
        <div v-if="value && (!i || graded)" class="reading">
          <b v-if="spec.specified">子の指定 {{ value.child }}px</b>
          <b>外側 {{ value.outside }}px</b>
          <b v-if="!spec.specified">内側 {{ value.inside }}px</b>
        </div>
      </figure>
    </div>
    <div v-else>A〜Dを選ぶと、予想した配置が表示されます。</div>
  </div>
</template>

<style scoped>
.parent-margins { text-align:center; color:#283b37; }
.conditions { display:flex; align-items:center; justify-content:center; flex-wrap:wrap; gap:6px; margin:8px 0 14px; }
.conditions span { display:inline-block; padding:3px 8px; }
.conditions .child { margin-left:5px; }
.compare { display:grid; grid-template-columns:repeat(2,minmax(0,1fr)); gap:8px; }
figure { margin:0; padding:8px 4px; border-radius:9px; background:#fafaf7; }
figcaption { font-weight:700; margin-bottom:8px; }
.stage { display:flow-root; background:#fcebd9; line-height:30px; }
.prior { background:#e6f1f8; box-shadow:inset 0 0 0 1px #516d79; }
.parent { background:#e2f2e9; outline:1px solid #28624f; outline-offset:-1px; }
.child { background:white; box-shadow:inset 0 0 0 1px #28624f; }
.stage .child, .inner { margin-inline:10%; }
.inner { background:#fcebd9; }
.pending { padding-top:30px; }
.reading { margin-top:8px; display:grid; gap:2px; }
.reading b { white-space:nowrap; }
</style>
