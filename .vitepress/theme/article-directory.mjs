import { articleKey } from './article-understanding.mjs'

// Use only the navigation already published by VitePress.
export function articleDirectory(items, parents = [], progressParents = parents) {
  return items.flatMap(item => {
    if (item.items) {
      if (!item.text) return articleDirectory(item.items, parents, progressParents)
      const heading = item.chapterNumber ? item.chapterNumber + '章 ' + item.text : item.text
      return articleDirectory(item.items, [...parents, item.text], [...progressParents, heading])
    }
    const key = articleKey(item.link)
    if (!key) return []
    const title = item.text
    return [{
      key, title, link: item.link, parents, search: normalize([...parents, title].join(' ')),
      progressGroup: progressParents.join(' › '), sectionNumber: item.sectionNumber
    }]
  })
}

export function articlesInGroup(articles, parents) {
  return articles.filter(article => parents.every((name, index) => article.parents[index] === name))
}

const normalize = text => text.normalize('NFKC').toLowerCase()
export function findArticles(articles, query) {
  const words = normalize(query).trim().split(/\s+/)
  if (!words[0]) return articles
  const matches = text => words.every(word => text.includes(word))
  const titles = [], other = []
  for (const article of articles) {
    if (matches(article.search)) (matches(normalize(article.title)) ? titles : other).push(article)
  }
  return [...titles, ...other]
}

export const bookmarkKey = 'wiki-saved-articles-v1'
export function readBookmarks(storage) {
  const data = JSON.parse(storage.getItem(bookmarkKey) ?? '[]')
  if (!Array.isArray(data) || data.some(key => !articleKey(key))) throw Error('Invalid bookmarks')
  return new Set(data)
}
