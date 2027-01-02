<script setup>
import { computed, inject } from 'vue'
import { useData, withBase } from 'vitepress'
import SidebarEntry from './SidebarEntry.vue'
import { understandingKey } from './article-understanding.mjs'

const props = defineProps({ items: { type: Array, required: true }, savedCount: Number })
defineEmits(['saved'])
const { page } = useData()
const understanding = inject(understandingKey)
const home = computed(() => props.items.find(item => item.link === '/'))
const study = computed(() => props.items.find(item => item.text === '暗記' && item.items))
const exercises = computed(() => props.items.find(item => item.text === '問題集'))
const chapters = computed(() => props.items.filter(item => item !== home.value && item !== study.value && item !== exercises.value))
</script>
<template>
  <div class="chapter-sidebar">
    <SidebarEntry v-if="home" :item="home" />
    <a class="chapter-link" :href="withBase('/introduction.html')"
      :aria-current="page.relativePath === 'introduction.md' ? 'page' : undefined">はじめに</a>
    <a class="chapter-link" :href="withBase('/updates.html')"
      :aria-current="page.relativePath === 'updates.md' ? 'page' : undefined">更新予定</a>
    <button type="button" class="saved-articles" aria-haspopup="dialog" @click="$emit('saved')">
      保存した記事 <span>{{ savedCount }}</span>
    </button>
    <SidebarEntry v-if="study" :item="study" />
    <SidebarEntry v-if="exercises" :item="exercises" />
    <div class="sidebar-toolbar">
      <strong class="sidebar-heading">記事一覧</strong>
      <span class="sidebar-check-hint">理解した記事にチェック</span>
    </div>
    <p v-if="understanding?.state.notice" class="sidebar-check-notice" role="status">{{ understanding.state.notice }}</p>
    <SidebarEntry v-for="item in chapters" :key="item.text || item.link" :item="item" />
  </div>
</template>
