<script setup>
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import CurrentArticle from './CurrentArticle.vue'
import SidebarGroup from './SidebarGroup.vue'

defineProps({ items: { type: Array, required: true }, opened: Boolean, compact: Boolean })
defineEmits(['toggle', 'close'])
const { theme, site } = useData()
const title = computed(() => theme.value.siteTitle || site.value.title)
const button = ref()
defineExpose({ button })
</script>

<template>
  <button v-if="items.length" ref="button" class="wiki-sidebar-trigger" type="button"
    aria-controls="VPSidebarNav" :aria-expanded="opened"
    :aria-label="opened ? '記事一覧を閉じる' : '記事一覧を開く'"
    :title="opened ? '記事一覧を閉じる' : '記事一覧を開く'" @click="$emit('toggle')">
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
      <path d="M4 6h16M4 12h16M4 18h16" />
    </svg>
  </button>
  <header class="site-navigation" aria-label="サイト共通ヘッダー">
    <div class="site-navigation__bar">
      <a class="site-navigation__title" :href="withBase('/')">{{ title }}</a>
      <CurrentArticle />
    </div>
  </header>
  <button v-if="items.length && compact && opened" class="wiki-sidebar-backdrop"
    type="button" tabindex="-1" aria-label="記事一覧を閉じる" @click="$emit('close')" />
  <aside v-if="items.length" class="VPSidebar wiki-site-sidebar" aria-label="記事一覧" @click.stop>
    <nav id="VPSidebarNav" aria-label="記事一覧" tabindex="-1">
      <SidebarGroup :items="items" />
    </nav>
  </aside>
</template>
