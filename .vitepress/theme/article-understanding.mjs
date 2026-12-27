import { reactive } from 'vue'

export const understandingKey = Symbol('wiki-article-understanding')
export const understandingStorageKey = 'wiki-article-understanding-v1'

export function articleKey(link) {
  if (typeof link !== 'string' || /^(?:[a-z]+:|\/\/)/i.test(link)) return ''
  try {
    const path = decodeURI(link.split(/[?#]/)[0]).replace(/^\/+/, '').replace(/\.md$/, '.html')
    if (!path.endsWith('.html') || path === 'index.html' || path.split('/').some(part => part === '..')) return ''
    return path
  } catch { return '' }
}

export function isCheckableArticle(link) {
  const key = articleKey(link)
  return !!key && !['04_参照', '08_暗記', '09_問題集'].includes(key.split('/')[0])
}

export function createArticleUnderstanding(storage) {
  const state = reactive({ checked: {}, notice: '' })
  return {
    state,
    restore() {
      try {
        const raw = storage?.getItem(understandingStorageKey)
        if (!raw) { state.checked = {}; state.notice = ''; return }
        const data = JSON.parse(raw)
        if (data?.version !== 1 || !Array.isArray(data.articles) || data.articles.some(link => !articleKey(link))) throw Error('Invalid article checks')
        state.checked = Object.fromEntries(data.articles.map(link => [articleKey(link), true]))
        state.notice = ''
      } catch { state.notice = 'チェックを読み込めませんでした。この画面では新しくチェックできます。' }
    },
    isChecked(link) { return state.checked[articleKey(link)] === true },
    setChecked(link, checked) { this.setMany([link], checked) },
    setMany(links, checked) {
      if (typeof checked !== 'boolean') return
      const keys = links.filter(isCheckableArticle).map(articleKey)
      if (!keys.length) return
      for (const key of keys) {
        if (checked) state.checked[key] = true
        else delete state.checked[key]
      }
      try {
        storage?.setItem(understandingStorageKey, JSON.stringify({ version: 1, articles: Object.keys(state.checked).sort() }))
        state.notice = ''
      } catch { state.notice = 'チェックを保存できません。この画面を開いている間は利用できます。' }
    }
  }
}
