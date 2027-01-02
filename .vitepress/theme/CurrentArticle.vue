<script setup>
import { computed, inject } from 'vue'
import { useData } from 'vitepress'
import { isSiteInfoPage } from '../site-pages.mjs'
import { articleNumbers, displayTitle } from '../display-titles.mjs'
import { articleKey, isCheckableArticle, understandingKey } from './article-understanding.mjs'

defineProps({ parents: { type: Array, default: () => [] } })
defineEmits(['browse'])
const understanding = inject(understandingKey)
const { page, frontmatter } = useData()
const article = computed(() => articleKey(page.value.relativePath))
const checkable = computed(() => isCheckableArticle(page.value.relativePath))
const title = computed(() => displayTitle(page.value.title || frontmatter.value.title || ''))
const position = computed(() => {
  const numbers = frontmatter.value.detailNumbers ?? articleNumbers(page.value.relativePath || '')
  return numbers ? numbers.chapter + '章' + numbers.section + '節' : ''
})
const headerTitle = computed(() => [position.value, title.value].filter(Boolean).join(' '))
const visible = computed(() => understanding && article.value && title.value && !page.value.isNotFound && !isSiteInfoPage(page.value.relativePath)
  && frontmatter.value.layout !== 'flashcards' && frontmatter.value.sidebar !== false)
</script>

<template>
  <div v-if="visible" class="article-context">
    <nav v-if="parents.length" class="article-crumbs" aria-label="パンくずリスト">
      <span v-for="(name, index) in parents" :key="index">
        <button type="button" aria-haspopup="dialog" :aria-label="name + 'の記事一覧を開く'"
          @click="$emit('browse', parents.slice(0, index + 1))">{{ name }}</button>
      </span>
      <span v-if="position" class="article-position" aria-current="page">{{ position }}</span>
    </nav>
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
