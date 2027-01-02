<script setup>
import { computed, inject, nextTick, onMounted, onUnmounted, ref, watch } from 'vue'
import { useData, withBase } from 'vitepress'
import SidebarGroup from './SidebarGroup.vue'
import ProgressDialog from './ProgressDialog.vue'
import ArticleFinder from './ArticleFinder.vue'
import { isCheckableArticle, understandingKey } from './article-understanding.mjs'
import { bookmarkKey, readBookmarks } from './article-directory.mjs'

const props = defineProps({
  items: { type: Array, required: true }, articles: { type: Array, required: true },
  current: Object, opened: Boolean, compact: Boolean
})
const emit = defineEmits(['toggle', 'close'])
const { theme, site, page } = useData()
const title = computed(() => theme.value.siteTitle || site.value.title)
const understanding = inject(understandingKey, null)
const lessons = computed(() => props.articles.filter(item => isCheckableArticle(item.key)))
const completed = computed(() => lessons.value.filter(item => understanding?.isChecked(item.key)).length)
const progressDialog = ref()
const progressItems = computed(() => lessons.value.map(item => ({
  id: item.key, title: item.title, group: item.progressGroup, sectionNumber: item.sectionNumber,
  status: understanding.isChecked(item.key) ? 'solved' : 'new'
})))
function updateChecks(keys, status) {
  understanding.setMany(keys, status === 'solved')
}
const button = ref()
const nav = ref()
const finder = ref()
const saved = ref(new Set())
const savedArticles = computed(() => props.articles.filter(item => saved.value.has(item.key)))
const marked = computed(() => saved.value.has(props.current?.key))
const notice = ref('')
defineExpose({ button, openGroup: parents => openDialog(finder.value, 'group', parents) })

function restore(event) {
  if (event?.key && event.key !== bookmarkKey) return
  try {
    saved.value = readBookmarks(window.localStorage)
    notice.value = ''
  } catch {
    notice.value = '保存した記事を読み込めませんでした。'
  }
}
function toggleBookmark(key) {
  if (saved.value.has(key)) saved.value.delete(key)
  else saved.value.add(key)
  try {
    window.localStorage.setItem(bookmarkKey, JSON.stringify([...saved.value]))
    notice.value = ''
  } catch {
    notice.value = 'この記事の保存状態は再読み込みまで有効です。'
  }
}
async function openDialog(target, mode, parents) {
  if (props.opened) {
    emit('close')
    await nextTick()
    button.value?.focus()
  }
  target.open(mode, parents)
}
function shortcut(event) {
  if (event.isComposing || event.defaultPrevented || event.altKey || event.shiftKey) return
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k'
    && !document.documentElement.classList.contains('wiki-card-only')) {
    event.preventDefault()
    if (!document.querySelector('.progress-dialog[open]')) openDialog(finder.value, 'search')
  }
}
function revealArticle() {
  const list = nav.value
  const active = list?.querySelector('[aria-current="page"]')
  if (!active || !list.clientHeight) return
  const box = list.getBoundingClientRect()
  const link = active.getBoundingClientRect()
  if (link.top < box.top || link.bottom > box.bottom) {
    list.scrollTop += link.top - box.top - (list.clientHeight - link.height) / 2
  }
}
watch([() => page.value.relativePath, () => props.opened, () => props.compact], async () => {
  await nextTick()
  revealArticle()
})
onMounted(() => {
  restore()
  revealArticle()
  window.addEventListener('keydown', shortcut)
  window.addEventListener('storage', restore)
})
onUnmounted(() => {
  window.removeEventListener('keydown', shortcut)
  window.removeEventListener('storage', restore)
})
</script>

<template>
  <header class="site-navigation" aria-label="サイト共通ヘッダー">
    <div class="site-navigation__bar">
      <div class="site-brand">
        <button v-if="items.length" ref="button" class="wiki-sidebar-trigger wiki-icon" type="button"
          aria-controls="VPSidebarNav" :aria-expanded="opened"
          :aria-label="opened ? '記事一覧を閉じる' : '記事一覧を開く'" @click="$emit('toggle')">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
        <a class="site-navigation__title" :href="withBase('/')">
          <img :src="withBase('/wiki-logo.svg')" :alt="title" width="987" height="106">
        </a>
      </div>
      <button class="wiki-search" type="button" aria-label="記事を検索" aria-haspopup="dialog"
        aria-keyshortcuts="Control+k Meta+k" @click="openDialog(finder, 'search')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
          <circle cx="10.5" cy="10.5" r="7.5" /><path d="m16 16 5 5" />
        </svg>
        <span>記事を検索</span><kbd>Ctrl K</kbd>
      </button>
      <div class="site-actions">
        <button v-if="current" class="wiki-bookmark" type="button" :aria-pressed="marked" aria-label="記事を保存"
          :title="marked ? '保存を解除' : 'この記事を保存'" @click="toggleBookmark(current.key)">
          <svg width="20" height="20" viewBox="0 0 24 24" :fill="marked ? 'currentColor' : 'none'" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" aria-hidden="true">
            <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1Z" />
          </svg>
          {{ marked ? '保存済み' : '保存' }}
        </button>
      </div>
    </div>
    <p v-if="notice" class="bookmark-notice" role="status">{{ notice }}</p>
  </header>
  <button v-if="items.length && compact && opened" class="wiki-sidebar-backdrop"
    type="button" tabindex="-1" aria-label="記事一覧を閉じる" @click="$emit('close')" />
  <aside v-if="items.length" class="VPSidebar wiki-site-sidebar" aria-label="記事一覧" @click.stop>
    <div class="drawer-heading">
      <strong>記事一覧</strong>
      <button type="button" class="wiki-icon" aria-label="記事一覧を閉じる" @click="$emit('close')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg>
      </button>
    </div>
    <nav id="VPSidebarNav" ref="nav" aria-label="記事一覧" tabindex="-1" @click="$event.target.closest('a') && $emit('close')">
      <SidebarGroup :items="items" :saved-count="savedArticles.length" @saved="openDialog(finder, 'saved')" />
    </nav>
    <button v-if="lessons.length" type="button" class="sidebar-progress" aria-haspopup="dialog"
      @click="openDialog(progressDialog)">
      <span>学習の進捗 <span><b>{{ completed }}</b> / {{ lessons.length }} 記事</span></span>
      <progress aria-label="理解した記事数" :max="lessons.length" :value="completed" />
    </button>
  </aside>
  <ProgressDialog v-if="understanding" ref="progressDialog" :items="progressItems"
    :notice="understanding.state.notice" @change="updateChecks" />
  <ArticleFinder ref="finder" :articles="articles" :saved="savedArticles" :notice="notice" @remove="toggleBookmark" />
</template>
