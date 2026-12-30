<script setup>
import { computed, nextTick, ref, watch } from 'vue'
import { useData } from 'vitepress'
import { statusLabels } from './workbook-state.mjs'

const props = defineProps({
  items: { type: Array, required: true }, workbook: Boolean, scope: String, notice: String
})
const emit = defineEmits(['change'])
const { page } = useData()
const dialog = ref()
const list = ref()
const batchButton = ref()
const active = ref(false)
const selecting = ref(false)
const selected = ref(new Set())
const query = ref('')
const filter = ref('')
const chapter = ref('')
const chapters = computed(() => [...new Set(props.items.map(item => item.group).filter(Boolean))])
const labels = computed(() => props.workbook ? statusLabels : { new: '未チェック', solved: '理解した' })
const unit = computed(() => props.workbook ? '問' : '記事')
const completed = computed(() => props.items.filter(item => item.status === 'solved').length)
const changed = computed(() => props.items.filter(item => item.status !== 'new'))
const visible = computed(() => {
  const words = query.value.normalize('NFKC').toLowerCase().trim().split(/\s+/)
  return props.items.filter(item => {
    if (chapter.value && item.group !== chapter.value) return false
    if (filter.value && item.status !== filter.value) return false
    const section = item.sectionNumber ? item.sectionNumber + '節 ' : ''
    const text = (item.group + ' ' + section + item.title).normalize('NFKC').toLowerCase()
    return words.every(word => text.includes(word))
  })
})
const allSelected = computed(() => visible.value.length > 0 && isSelected(visible.value))
const byChapter = computed(() => {
  const groups = new Map()
  for (const item of visible.value) {
    if (!groups.has(item.group)) groups.set(item.group, [])
    groups.get(item.group).push(item)
  }
  return groups
})
function isSelected(items) {
  return items.every(item => selected.value.has(item.id))
}
function partlySelected(items) {
  return !isSelected(items) && items.some(item => selected.value.has(item.id))
}

async function open() {
  query.value = filter.value = chapter.value = ''
  selecting.value = false
  selected.value.clear()
  active.value = true
  await nextTick()
  dialog.value.showModal()
}
function toggleSelection() {
  selecting.value = !selecting.value
  selected.value.clear()
}
function toggleGroup(items) {
  const remove = isSelected(items)
  for (const { id } of items) {
    if (remove) selected.value.delete(id)
    else selected.value.add(id)
  }
}
function check(item, checked) {
  if (!selecting.value) emit('change', [item.id], checked ? 'solved' : 'new')
  else if (checked) selected.value.add(item.id)
  else selected.value.delete(item.id)
}
function apply(status) {
  emit('change', [...selected.value], status)
  toggleSelection()
  batchButton.value.focus()
}
function reset() {
  const target = props.workbook ? '「' + props.scope + '」の全問を未挑戦に戻しますか？' : 'すべての記事の「理解した」を外しますか？'
  if (!window.confirm(target + '\n検索・絞り込みに関係なく、' + changed.value.length + unit.value + 'の記録をリセットします。')) return
  emit('change', changed.value.map(item => item.id), 'new')
  query.value = filter.value = chapter.value = ''
  batchButton.value.focus()
}
watch([query, filter, chapter], () => { if (list.value) list.value.scrollTop = 0 })
watch(() => page.value.relativePath, () => dialog.value?.close())
defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" class="progress-dialog" :aria-label="workbook ? '問題集の達成率' : '学習の進捗'"
    @close="active = false" @click.self="dialog.close()" @keydown.stop>
    <div v-if="active" class="panel">
      <div class="heading">
        <div>
          <h2>{{ workbook ? '問題集の達成率' : '学習の進捗' }}</h2>
          <small v-if="scope">{{ scope }}</small>
        </div>
        <span role="status">{{ labels.solved }} <b>{{ completed }}</b> / {{ items.length }} {{ unit }}</span>
        <button type="button" class="wiki-icon" aria-label="閉じる" autofocus @click="dialog.close()">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M6 18 18 6" /></svg>
        </button>
      </div>
      <div v-if="!workbook && chapters.length" class="filters chapter-filter">
        <select v-model="chapter" aria-label="章で絞り込む">
          <option value="">すべての章</option>
          <option v-for="group in chapters" :key="group" :value="group">{{ group }}</option>
        </select>
      </div>
      <div class="filters">
        <input v-model="query" type="search" :placeholder="workbook ? '問題名・章名で検索' : '記事名・章・節で検索'" aria-label="一覧を検索">
        <select v-model="filter" aria-label="状態で絞り込む">
          <option value="">すべて</option>
          <option v-for="(label, key) in labels" :key="key" :value="key">{{ label }}</option>
        </select>
      </div>
      <div class="tools">
        <template v-if="selecting">
          <button type="button" :disabled="!visible.length" @click="toggleGroup(visible)">{{ allSelected ? '表示分を解除' : '表示分を全選択' }}</button>
          <span role="status">{{ selected.size }}件選択中</span>
        </template>
        <span v-else>{{ visible.length }}{{ unit }}を表示</span>
        <button ref="batchButton" type="button" :aria-pressed="selecting" @click="toggleSelection">{{ selecting ? 'キャンセル' : '複数選択' }}</button>
      </div>
      <p v-if="notice" role="alert">{{ notice }}</p>
      <div ref="list" class="rows">
        <p v-if="!visible.length" role="status">該当する{{ workbook ? '問題' : '記事' }}はありません。</p>
        <template v-for="(item, i) in visible" :key="item.id">
          <h3 v-if="item.group && item.group !== visible[i-1]?.group">
            <label v-if="selecting && !workbook">
              <input type="checkbox" :checked="isSelected(byChapter.get(item.group))"
                :indeterminate="partlySelected(byChapter.get(item.group))"
                :aria-label="item.group + 'の表示中の記事を選択'"
                @change="toggleGroup(byChapter.get(item.group))">
              {{ item.group }}
            </label>
            <template v-else>{{ item.group }}</template>
          </h3>
          <div class="row" :class="{ chosen: selecting && selected.has(item.id) }">
            <label>
              <input type="checkbox" :checked="selecting ? selected.has(item.id) : item.status === 'solved'"
                :aria-label="(item.sectionNumber ? item.sectionNumber + '節 ' : '') + item.title + (selecting ? 'を選択' : 'を' + labels.solved)"
                @change="check(item, $event.target.checked)">
              <span v-if="item.sectionNumber" class="section-number">{{ item.sectionNumber }}節</span>
              {{ item.title }}
            </label>
            <select v-if="workbook && !selecting" :value="item.status" :aria-label="item.title + 'の状態'"
              @change="emit('change', [item.id], $event.target.value)">
              <option v-for="(label, key) in labels" :key="key" :value="key">{{ label }}</option>
            </select>
            <small v-else-if="selecting">{{ labels[item.status] }}</small>
          </div>
        </template>
      </div>
      <div class="actions">
        <template v-if="selecting">
          <button type="button" :disabled="!selected.size" @click="apply('new')">{{ workbook ? '未挑戦' : 'チェックを外す' }}</button>
          <button v-if="workbook" type="button" :disabled="!selected.size" @click="apply('review')">要復習</button>
          <button type="button" class="primary" :disabled="!selected.size" @click="apply('solved')">{{ workbook ? '解けた' : 'チェックをつける' }}</button>
        </template>
        <template v-else>
          <button type="button" class="reset" :disabled="!changed.length" @click="reset">すべてリセット</button>
          <button type="button" class="primary" @click="dialog.close()">閉じる</button>
        </template>
      </div>
    </div>
  </dialog>
</template>

<style scoped>
.progress-dialog {
  position: fixed;
  inset: 0;
  width: min(40rem, 100% - 1.5rem);
  max-width: none;
  max-height: none;
  padding: 0;
  margin: auto;
  border: 0;
  border-radius: 1rem;
  color: var(--vp-c-text-1);
  background: var(--vp-c-bg);
  box-shadow: var(--vp-shadow-3);
  overscroll-behavior: contain;
}
.progress-dialog::backdrop { background: #142c2466; }
.panel {
  --pad: clamp(.85rem, 4vw, 1.5rem);
  height: min(43rem, 88dvh);
  display: flex;
  flex-direction: column;
  font-size: .93rem;
  line-height: 1.55;
  overflow-wrap: anywhere;
}
.heading, .filters, .tools, .row, label, .actions { display: flex; align-items: center; gap: .65rem; }
.heading, .filters, .tools, .actions, .row { padding-inline: var(--pad); }
.heading { padding-block: .95rem .8rem; }
.heading > div { flex: 1; }
.heading span, .tools, small { color: var(--vp-c-text-2); font-size: .83rem; }
.heading span, small { white-space: nowrap; }
.heading small { white-space: normal; }
h2 { font-size: 1.21rem; font-weight: 700; }
b { color: var(--vp-c-brand-1); font-size: 1rem; }
.wiki-icon { margin-right: -.6rem; }
input[type=search], select {
  border: 1px solid var(--vp-c-divider);
  border-radius: .55rem;
  padding: .48rem .65rem;
  background: var(--vp-c-bg);
  min-height: 2.65rem;
}
input[type=search] { min-width: 0; flex: 1; font-size: 1rem; }
select { appearance: auto; cursor: pointer; }
.chapter-filter { margin-bottom: .55rem; }
.chapter-filter select { width: 100%; min-width: 0; text-overflow: ellipsis; }
.section-number { flex: none; min-width: 2.5em; color: var(--vp-c-brand-1); font-size: .85rem; font-variant-numeric: tabular-nums; }
.tools { min-height: 2.85rem; }
.tools button { color: var(--vp-c-brand-1); min-height: 2.5rem; font-weight: 600; }
.tools button:hover { text-decoration: underline; }
.tools button:last-child { margin-left: auto; }
.rows { flex: 1; overflow: auto; overscroll-behavior: contain; scrollbar-width: thin; }
h3 { padding: .5rem var(--pad); font-size: .82rem; font-weight: 650; color: var(--vp-c-brand-1); background: var(--vp-c-brand-soft); }
.row + .row { border-top: 1px solid var(--vp-c-divider); }
.row:hover { background: var(--vp-c-bg-soft); }
.row.chosen { background: var(--wiki-selected-bg); }
label { cursor: pointer; flex: 1; min-height: 3.1rem; padding-block: .75rem; }
h3 label { min-height: 1.75rem; padding: 0; }
input[type=checkbox] { flex: none; width: 1.1rem; height: 1.1rem; margin: 0; accent-color: var(--vp-c-brand-1); cursor: pointer; }
.row select { font-size: .85rem; padding: .3rem; min-height: 2.25rem; }
p { text-align: center; padding: 1rem; font-size: .88rem; }
.actions { border-top: 1px solid var(--vp-c-divider); justify-content: flex-end; padding-block: .9rem; }
.actions button { border: 1px solid var(--vp-c-divider); border-radius: .55rem; padding: .5rem 1rem; min-height: 2.65rem; font-weight: 600; }
.actions .reset { margin-right: auto; color: var(--vp-c-danger-1); padding-inline: 0; border: none; }
.actions .primary { color: white; background: var(--vp-c-brand-1); }
.actions button:enabled:hover { filter: brightness(.9); text-decoration: underline; }
button:disabled { cursor: default; opacity: .45; }
:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
@media (max-width: 480px) {
  .heading { display: grid; grid-template-columns: 1fr auto; gap: .15rem; }
  .heading button { grid-area: 1 / 2 / 3 / 3; }
  .panel { font-size: .88rem; }
  .actions { gap: .4rem; }
  .actions button { padding-inline: .55rem; font-size: .83rem; }
  .tools { gap: .45rem; font-size: .78rem; }
}
@media (max-height: 500px) {
  .panel { height: calc(100dvh - 1rem); }
  .heading, .actions { padding-block: .25rem; }
  .tools { min-height: 2.25rem; }
}
</style>
