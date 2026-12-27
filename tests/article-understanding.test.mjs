import { test } from 'node:test'
import assert from 'node:assert/strict'
import { articleKey, isCheckableArticle, createArticleUnderstanding, understandingStorageKey } from '../.vitepress/theme/article-understanding.mjs'

const storage = () => { const values = new Map(); return { values, getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) } }

test('article checks share a key across Markdown, encoded links and heading navigation', () => {
  assert.equal(articleKey('/02_基礎/記事.md'), articleKey('/02_%E5%9F%BA%E7%A4%8E/%E8%A8%98%E4%BA%8B.html#heading'))
  for (const link of ['/', '/index.html', '#heading', 'https://example.com/article.html', '../article.html', '/bad%.html']) assert.equal(articleKey(link), '')
})

test('checking and unchecking persist per article without changing other saved data', () => {
  const saved = storage()
  saved.setItem('sw428.wiki.flashcards.v1', 'unchanged learning history')
  const first = createArticleUnderstanding(saved)
  first.setChecked('/a.md', true)
  first.setChecked('/b.html', true)
  first.setChecked('/a.html#heading', false)
  const restored = createArticleUnderstanding(saved)
  restored.restore()
  assert.equal(restored.isChecked('/a.html'), false)
  assert.equal(restored.isChecked('/b.md'), true)
  assert.equal(saved.getItem('sw428.wiki.flashcards.v1'), 'unchanged learning history')
  assert.deepEqual(JSON.parse(saved.getItem(understandingStorageKey)), { version: 1, articles: ['b.html'] })
})

test('batch updates write once and reset only the listed lessons', () => {
  const saved = storage()
  let writes = 0
  const checks = createArticleUnderstanding({
    getItem: saved.getItem, setItem(key, value) { writes++; saved.setItem(key, value) }
  })
  saved.setItem(understandingStorageKey, JSON.stringify({ version: 1, articles: ['other.html', '04_参照/a.html'] }))
  checks.restore()
  checks.setMany(['a.md', 'b.html', '09_問題集/a.html'], true)
  assert.equal(writes, 1)
  assert.equal(checks.isChecked('a.html'), true)
  assert.equal(checks.isChecked('b.md'), true)
  checks.setMany(['a.md', 'b.md', '04_参照/a.html'], false)
  assert.equal(writes, 2)
  assert.deepEqual(JSON.parse(saved.getItem(understandingStorageKey)).articles, ['04_参照/a.html', 'other.html'])
})

test('restoring from another tab adds, removes and clears article checks', () => {
  const saved = storage(), first = createArticleUnderstanding(saved), second = createArticleUnderstanding(saved)
  first.setChecked('/a.html', true); second.restore()
  assert.equal(second.isChecked('/a.md'), true)
  first.setChecked('/a.html', false); second.restore()
  assert.equal(second.isChecked('/a.html'), false)
  first.setChecked('/b.html', true); second.restore()
  saved.values.delete(understandingStorageKey); second.restore()
  assert.equal(second.isChecked('/b.html'), false)
})

test('malformed and blocked storage retain session checks and show a notice', () => {
  for (const raw of ['{', '{"version":2,"articles":[]}', '{"version":1,"articles":[null]}']) {
    const saved = { getItem: () => raw, setItem() { throw Error('blocked') } }
    const checks = createArticleUnderstanding(saved); checks.restore()
    assert(checks.state.notice)
    checks.setChecked('/a.html', true)
    assert.equal(checks.isChecked('/a.html'), true)
    assert(checks.state.notice)
  }
  const checks = createArticleUnderstanding({ getItem() { throw Error('blocked') } })
  assert.doesNotThrow(() => checks.restore())
})

test('navigation targets outside article pages cannot write understanding state', () => {
  const saved = storage(), checks = createArticleUnderstanding(saved)
  checks.setChecked('/', true); checks.setChecked('https://example.com/a.html', true)
  checks.setChecked('/a.html', 'true')
  assert.equal(saved.values.size, 0)
})


test('dictionary and memorization paths have no understanding check while article keys remain compatible', () => {
  for (const link of [
    '/04_参照/用語.md', '/08_暗記/01_暗記の使い方.html',
    '/08_暗記/資格試験/学習.html#question',
    '/04_%E5%8F%82%E7%85%A7/%E7%94%A8%E8%AA%9E.html',
    '/08_%E6%9A%97%E8%A8%98/01_list.html',
    '/', 'https://example.com/a.html', '/bad%.html'
  ]) assert.equal(isCheckableArticle(link), false, link)
  for (const link of ['/01_導入/記事.md', '/02_基礎/記事.html', '/03_詳細/記事.html#heading', '/05_疑問/記事.md']) {
    assert.equal(isCheckableArticle(link), true, link)
  }
  const saved = storage()
  saved.setItem(understandingStorageKey, JSON.stringify({version:1,articles:['02_基礎/記事.html','04_参照/用語.html','08_暗記/学習.html']}))
  const previous = saved.getItem(understandingStorageKey)
  const checks = createArticleUnderstanding(saved); checks.restore()
  assert.equal(checks.state.notice, '')
  assert.equal(checks.isChecked('/02_基礎/記事.md'), true)
  assert.equal(saved.getItem(understandingStorageKey), previous)
})
