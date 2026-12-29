import path from 'node:path'
import MarkdownIt from 'markdown-it'
import { isArticlePage } from '../.vitepress/site-pages.mjs'

const md = new MarkdownIt({ html: true })
const directory = '00_Wiki共通/02_再整理'
const lists = {
  articles: '02_ファイル一覧(ユーザー用).md',
  images: '03_画像一覧(ユーザー用).md'
}

// Only data cells from the current file tables are meaningful. Other tables
// include candidates, archived copies, and links to related articles.
function* rows(markdown) {
  let row
  for (const token of md.parse(markdown, {})) {
    if (token.type === 'tr_open') row = []
    if (row && token.type === 'inline') row.push(token)
    if (token.type === 'tr_close') { yield row; row = undefined }
    if (token.type === 'table_close') yield []
  }
}

function columns(kind, headers) {
  const names = headers.map(cell => cell.content)
  const status = names.findIndex(name => /^レビュー管理番号(（再整理状態）|・状態)?$/.test(name))
  if (status < 0) return
  const file = names.findIndex(name => (kind === 'articles'
    ? ['タイトル', 'ファイル'] : ['ファイル', 'SVG', 'PNG', '掲載画像']).includes(name))
  if (file < 0) return
  return { file, status, note: names.indexOf('更新・確認状況') }
}

function completed(kind, markdown, published) {
  const found = new Set()
  let cols, hasMainTable = false
  for (const row of rows(markdown)) {
    if (!row.length) { cols = undefined; continue }
    if (!cols) {
      cols = columns(kind, row)
      if (cols && cols.note >= 0) hasMainTable = true
      continue
    }
    const status = row[cols.status]?.children.filter(t => t.type === 'text').map(t => t.content).join(' ').trim() ?? ''
    // Three protected images have their explicit designation in the note column.
    const protectedImage = kind === 'images' && row[cols.note]?.content.startsWith('**概成（保護保存・削除禁止）**')
    if (!protectedImage && !/【概成】|(?:^|\s)概成(?:$|\s|（r未登録）)/.test(status)) continue
    const link = row[cols.file]?.children.find(t => t.type === 'link_open')?.attrGet('href')
    if (!link?.startsWith('../../')) throw new Error('Invalid progress file link: ' + kind)
    const rel = path.posix.join(directory, decodeURIComponent(link.split(/[?#]/)[0]))
    if (Object.hasOwn(published, rel) &&
        (kind === 'articles' ? isArticlePage(rel) : /\.(svg|png|jpe?g|webp|gif|avif)$/i.test(rel))) found.add(rel)
  }
  if (!hasMainTable) throw new Error('Missing progress table: ' + kind)
  return [...found].sort()
}

export function progressStatus(published, read, now = new Date()) {
  const asOf = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(now)
  const status = { asOf }
  for (const [kind, name] of Object.entries(lists)) {
    status[kind] = completed(kind, read(directory + '/' + name), published)
  }
  return status
}
