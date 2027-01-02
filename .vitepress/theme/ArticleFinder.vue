<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useData, withBase } from 'vitepress'
import { articlesInGroup, findArticles } from './article-directory.mjs'
import { articleKey } from './article-understanding.mjs'

const props = defineProps({ articles: Array, saved: Array, notice: String })
defineEmits(['remove'])
const { page } = useData()
const dialog = ref()
const field = ref()
const list = ref()
const mode = ref('')
const query = ref('')
const searching = computed(() => mode.value === 'search')
const group = ref([])
const heading = computed(() => {
  if (searching.value) return '記事を検索'
  if (mode.value === 'group') return group.value.at(-1) + 'の記事一覧'
  return '保存した記事'
})
const current = computed(() => articleKey(page.value.relativePath))
const results = computed(() => {
  if (searching.value) return findArticles(props.articles, query.value)
  if (mode.value === 'group') return articlesInGroup(props.articles, group.value)
  return props.saved
})
async function open(value, parents = []) {
  query.value = ''
  group.value = parents
  mode.value = value
  await nextTick()
  if (!dialog.value.open) dialog.value.showModal()
  field.value?.focus()
  list.value.scrollTop = 0
}
function first(event) {
  if (!event.isComposing) list.value?.querySelector('a')?.click()
}
function move(event, delta) {
  if (event.isComposing) return
  event.preventDefault()
  const items = [...list.value.querySelectorAll('a')]
  const index = items.indexOf(document.activeElement)
  const target = index < 0 ? items[delta > 0 ? 0 : items.length - 1] : items[index + delta] || field.value
  target?.focus()
}
function outside(event) {
  const { left, right, top, bottom } = dialog.value.getBoundingClientRect()
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.value.close()
}
watch(() => page.value.relativePath, () => dialog.value?.close())
watch(query, () => { if (list.value) list.value.scrollTop = 0 })
defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" class="article-finder" :aria-label="heading"
    @click.self="outside" @close="mode = ''"
    @keydown.down="move($event, 1)" @keydown.up="move($event, -1)">
    <template v-if="mode">
      <div class="finder-heading">
        <template v-if="searching">
          <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
            <circle cx="10.5" cy="10.5" r="7.5" /><path d="m16 16 5 5" />
          </svg>
          <input ref="field" v-model="query" type="search" placeholder="記事名・章名で検索" aria-label="記事名・章名で検索"
            autofocus @keydown.enter="first">
        </template>
        <strong v-else>{{ heading }}</strong>
        <button type="button" class="wiki-icon" aria-label="閉じる" @click="dialog.close()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg>
        </button>
      </div>
      <div ref="list" class="finder-results">
        <p v-if="notice && mode === 'saved'" role="status">{{ notice }}</p>
        <p v-if="!results.length" class="finder-empty" role="status">
          {{ mode === 'saved' ? '保存した記事はありません。' : '該当する記事はありません。' }}
        </p>
        <div v-for="article in results" :key="article.key" class="finder-row">
          <a :href="withBase(article.link)" :aria-current="article.key === current ? 'page' : undefined" @click="dialog.close()">
            {{ article.title }}
            <small v-if="article.parents.length > group.length">{{ article.parents.slice(group.length).join(' › ') }}</small>
          </a>
          <button v-if="mode === 'saved'" type="button" :aria-label="article.title + 'の保存を解除'"
            @click="$emit('remove', article.key)">解除</button>
        </div>
      </div>
    </template>
  </dialog>
</template>

<style scoped>
.article-finder {
  position: fixed;
  inset: 0;
  width: min(36rem, 100% - 2rem);
  max-width: 100%;
  max-height: 86dvh;
  margin: min(12vh, 7rem) auto 0;
  padding: 0;
  border: 0;
  border-radius: 1rem;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  box-shadow: var(--vp-shadow-3);
  overscroll-behavior: contain;
}
.article-finder::backdrop { background: #142c2459; }
.finder-heading {
  display: flex;
  align-items: center;
  gap: .85rem;
  padding: .65rem .66rem .65rem 1.25rem;
  border-bottom: 1px solid var(--vp-c-divider);
}
.finder-heading input { flex: 1; min-width: 0; height: 2.8rem; font-size: 1rem; outline: none; }
.finder-heading svg { color: var(--vp-c-text-2); }
.finder-heading strong { overflow-wrap: anywhere; }
.finder-heading button { margin-left: auto; flex: none; }
.finder-results { max-height: 60dvh; padding: .5rem .8rem 1rem; overflow: auto; overscroll-behavior: contain; }
.finder-empty { padding: 3rem 0; text-align: center; color: var(--vp-c-text-2); }
.finder-row { display: flex; align-items: center; }
.finder-row a { flex: 1; min-width: 0; padding: .75rem; border-radius: 8px; overflow-wrap: anywhere; line-height: 1.55; }
.finder-row a:is(:hover, :focus) { background: var(--vp-c-brand-soft); color: var(--vp-c-brand-1); }
.finder-row a[aria-current] { font-weight: 700; color: var(--vp-c-brand-1); }
.finder-row small { display: block; margin-top: .18rem; font-size: .82rem; color: var(--vp-c-text-2); }
.finder-row button { padding: .7rem; color: var(--vp-c-brand-1); font-size: .86rem; }
@media (max-width: 639px), (max-height: 464px) {
  .article-finder { margin-top: .8rem; max-height: calc(100dvh - 1.6rem); }
  .finder-results { max-height: min(52dvh, 100dvh - 6rem); }
}
</style>
