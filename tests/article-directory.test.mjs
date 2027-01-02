import { test } from 'node:test'
import assert from 'node:assert/strict'
import { articleDirectory, articlesInGroup, findArticles, readBookmarks } from '../.vitepress/theme/article-directory.mjs'

const items = [
  { text: 'ホーム', link: '/' },
  { text: '中級', items: [{ text: 'HTML・CSS', items: [
    { text: '余白', link: '/02_基礎/余白.html' },
    { text: 'CSSの基礎', link: '/02_基礎/CSS.html' }
  ] }] },
  { text: '外部', link: 'https://example.org/page.html' }
]
const articles = articleDirectory(items)
test('site navigation supplies public article links and their own chapter labels', () => {
  assert.deepEqual(articles.map(item => item.key), ['02_基礎/余白.html', '02_基礎/CSS.html'])
  assert.deepEqual(articles[0].parents, ['中級', 'HTML・CSS'])
  assert.deepEqual(findArticles(articles, '　'), articles)
})
test('article and chapter search supports Japanese spaces, multiple terms, and title priority', () => {
  assert.deepEqual(findArticles(articles, '余白　ＨｔｍＬ'), [articles[0]])
  assert.deepEqual(findArticles(articles, 'css'), [articles[1], articles[0]])
  assert.deepEqual(findArticles(articles, '中級 外部'), [])
})
test('bookmarks hydrate only from valid article keys', () => {
  const get = text => readBookmarks({getItem: () => text})
  assert.equal(get(null).size, 0)
  assert.deepEqual([...get('["page.html","page.html"]')], ['page.html'])
  for (const invalid of ['{', '{}', '["/"]', '["https://example.org/page.html"]']) assert.throws(() => get(invalid))
})

test('progress keeps the sidebar chapter and section numbers without renaming articles', () => {
  const [basic, detail, plain] = articleDirectory([
    ...['基礎', '詳細'].map(text => ({ text, items: [{ text: 'HTML・CSS', items: [
      { text: 'Grid', chapterNumber: 11, items: [{ text: '列', sectionNumber: 3, link: '/' + text + '/99_列.html' }] }
    ] }] })),
    { text: 'Figma', items: [{ text: '基本', link: '/Figma/01_基本.html' }] }
  ])
  assert.equal(basic.progressGroup, '基礎 › HTML・CSS › 11章 Grid')
  assert.equal(detail.progressGroup, '詳細 › HTML・CSS › 11章 Grid')
  assert.equal(detail.sectionNumber, 3)
  assert.equal(detail.title, '列')
  assert.deepEqual(detail.parents, ['詳細', 'HTML・CSS', 'Grid'])
  assert.deepEqual(articlesInGroup([basic, detail, plain], basic.parents), [basic])
  assert.deepEqual(articlesInGroup([basic, detail, plain], ['詳細', 'HTML・CSS']), [detail])
  assert.equal(plain.progressGroup, 'Figma')
  assert.equal(plain.sectionNumber, undefined)
})
