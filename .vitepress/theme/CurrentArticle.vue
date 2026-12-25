<script setup>
import { computed, inject } from 'vue'
import { useData } from 'vitepress'
import { displayTitle } from '../display-titles.mjs'
import { articleKey, isCheckableArticle, understandingKey } from './article-understanding.mjs'

defineProps({ parents: { type: Array, default: () => [] } })
const understanding = inject(understandingKey)
const { page, frontmatter } = useData()
const article = computed(() => articleKey(page.value.relativePath))
const checkable = computed(() => isCheckableArticle(page.value.relativePath))
const title = computed(() => displayTitle(page.value.title || frontmatter.value.title || ''))
const position = computed(() => {
  const parts = (page.value.relativePath || '').split('/')
  const chapter = /^(\d+)_/.exec(parts.slice(2, -1).find(part => /^\d+_/.test(part)) || '')
  const section = /^(\d+)_/.exec(parts.at(-1) || '')
  return chapter && section && Number(chapter[1]) > 0 && Number(section[1]) > 0
    ? Number(chapter[1]) + '章' + Number(section[1]) + '節'
    : ''
})
const headerTitle = computed(() => [position.value, title.value].filter(Boolean).join(' '))
const visible = computed(() => understanding && article.value && title.value && !page.value.isNotFound
  && frontmatter.value.layout !== 'flashcards' && frontmatter.value.sidebar !== false)
</script>

<template>
  <div v-if="visible" class="article-context">
    <div v-if="parents.length" class="article-crumbs">
      <span v-for="(name, index) in parents" :key="index"
        :class="{ 'article-level': index === 0 && parents.length >= 3 }">{{ name }}</span>
      <span v-if="position" class="article-position">{{ position }}</span>
    </div>
    <component :is="checkable ? 'label' : 'div'" class="current-article"
      :class="{ 'current-article-static': !checkable }" :title="headerTitle">
      <input v-if="checkable" type="checkbox" :checked="understanding.isChecked(article)" :aria-label="title + 'を理解した'"
        @change="understanding.setChecked(article, $event.target.checked)">
      <span class="current-article-name">{{ headerTitle }}</span>
      <span v-if="checkable">理解した</span>
      <span v-if="checkable && understanding.state.notice" class="visually-hidden" role="status">{{ understanding.state.notice }}</span>
    </component>
  </div>
</template>
