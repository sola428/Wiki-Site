<script setup>
import { computed, inject, ref, watch } from 'vue'
import { useData, withBase } from 'vitepress'
import { isCheckableArticle, understandingKey } from './article-understanding.mjs'
const understanding = inject(understandingKey)
const props = defineProps({ item: { type: Object, required: true } })
const { page } = useData()
const normalize = value => decodeURI(value || '').replace(/\.(md|html)$/, '').replace(/\/$/, '').replace(/^\//, '')
const current = computed(() => normalize(page.value.relativePath).replace(/^index$/, ''))
const contains = item => item.link ? normalize(item.link) === current.value : item.items?.some(contains)
const active = computed(() => !!props.item.link && contains(props.item))
const expanded = ref(false)
watch([current, () => props.item], () => { expanded.value = !!contains(props.item) }, { immediate: true })
function toggle(event) {
  if (event.target !== event.currentTarget) return
  const details = event.currentTarget
  expanded.value = details.open
  if (details.open) {
    for (const sibling of details.parentElement.children) {
      if (sibling !== details && sibling.tagName === 'DETAILS') sibling.open = false
    }
  }
}
</script>

<template>
  <details v-if="item.items && item.text" class="chapter" :open="expanded" @toggle="toggle">
    <summary>
      <span v-if="item.chapterNumber" class="chapter-number">{{ item.chapterNumber }}章</span>
      <span>{{ item.text }}</span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="m6 9 6 6 6-6" />
      </svg>
    </summary>
    <div class="chapter-children">
      <SidebarEntry v-for="child in item.items" :key="child.link || child.text" :item="child" />
    </div>
  </details>
  <div v-else-if="item.items" class="chapter-links">
    <SidebarEntry v-for="child in item.items" :key="child.link || child.text" :item="child" />
  </div>
  <div v-else-if="understanding && isCheckableArticle(item.link)" class="chapter-row">
    <span v-if="item.sectionNumber" class="section-number">{{ item.sectionNumber }}節</span>
    <label class="chapter-check" :title="item.text + 'を理解した'">
      <input type="checkbox" :checked="understanding.isChecked(item.link)" :aria-label="item.text + 'を理解した'"
        @change="understanding.setChecked(item.link, $event.target.checked)">
    </label>
    <a class="chapter-link" :href="withBase(item.link)" :aria-current="active ? 'page' : undefined">{{ item.text }}</a>
  </div>
  <a v-else class="chapter-link" :href="withBase(item.link)" :aria-current="active ? 'page' : undefined">
    <span v-if="item.sectionNumber" class="section-number">{{ item.sectionNumber }}節</span>
    {{ item.text }}
  </a>
</template>
