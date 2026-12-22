<script setup>
import { inject } from 'vue'
import SidebarEntry from './SidebarEntry.vue'
import { understandingKey } from './article-understanding.mjs'

defineProps({ items: { type: Array, required: true } })
const understanding = inject(understandingKey)
</script>
<template>
  <div class="chapter-sidebar">
    <div class="sidebar-toolbar">
      <strong class="sidebar-heading">記事一覧</strong>
    </div>
    <p class="sidebar-check-hint">理解した記事にチェック</p>
    <p v-if="understanding?.state.notice" class="sidebar-check-notice" role="status">{{ understanding.state.notice }}</p>
    <SidebarEntry v-for="item in items" :key="item.text || item.link || 'home'" :item="item" />
  </div>
</template>