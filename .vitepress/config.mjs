import { favicon, withFavicon } from './favicon.mjs'
import { analyticsHead } from './analytics.mjs'
import { isArticlePage } from './site-pages.mjs'
import { writeLegacyRedirect } from './legacy-redirects.mjs'
import { isDeckPath, deckAssets } from './flashcards.mjs'
import { isExamPath, examEntries } from './exam-paths.mjs'
import { defineConfig } from 'vitepress'
import { readFileSync, mkdirSync, copyFileSync, writeFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import manifest from '../sync-manifest.json'
import policy from '../config/publish.json'
import { articleChecks, buildWorkbook } from './workbook.mjs'
import detailChapters from '../config/detail-chapters.json'
import { detailPositions } from './detail-chapters.mjs'
import { linkedDemos, publicLinks } from './public-links.mjs'
import { slugify } from './slugify.mjs'
import { articleNumbers, displayTitle, displayTitles, sidebarFolder } from './display-titles.mjs'
import { animatedImages } from './animated-images.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
function pageTitle(rel) {
  const text = readFileSync(path.join(root, 'docs', rel), 'utf8')
  return displayTitle((/^#\s+(.+)/m.exec(text)?.[1] || path.posix.basename(rel, '.md')).replaceAll(String.fromCharCode(96), ''))
}
const paths = Object.keys(manifest.files)
const positions = detailPositions(paths, detailChapters)
function makeSidebar() {
  const tree = {}
  const entries = paths
    .filter(rel => isArticlePage(rel) && !isExamPath(rel))
    .map(rel => [positions.get(rel)?.menuPath ?? rel, rel])
    .sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0)
  for (const [menuPath, rel] of entries) {
    const parts = menuPath.split('/')
    let node = tree
    for (const part of parts.slice(0, -1)) node = node[part] ||= {}
    node[parts.at(-1)] = rel
  }
  const visit = (node, parents = []) => Object.entries(node).map(([name, value]) => {
    if (typeof value === 'string') {
      return {
        text: pageTitle(value),
        link: '/' + value.replace(/\.md$/, '.html'),
        sectionNumber: positions.get(value)?.section ?? articleNumbers(value)?.section
      }
    }
    const folders = [...parents, name]
    const items = visit(value, folders)
    if (name === '09_問題集') {
      if (items.length === 1) return items[0]
      const entry = items.findIndex(item => item.link === '/' + policy.workbook.entry.replace(/\.md$/, '.html'))
      if (entry >= 0) {
        const [index] = items.splice(entry, 1)
        items.unshift({ ...index, text: '問題集一覧' })
      }
    }
    if (name === '08_暗記') items.push(...examEntries(Object.keys(manifest.files)))
    return { ...sidebarFolder(folders), collapsed: true, items }
  })
  return [{ text: 'ホーム', link: '/' }, ...visit(tree)]
}
const sidebar = makeSidebar()
const flattenLinks = items => items.flatMap(item => item.link ? [item.link] : flattenLinks(item.items || []))
const firstArticle = flattenLinks(sidebar).find(link => link !== '/')
const base = process.env.SITE_BASE || '/'
if (!base.startsWith('/') || !base.endsWith('/')) throw new Error('SITE_BASE must start and end with /')
const workbook = buildWorkbook(manifest, policy.workbook, base,
  rel => readFileSync(path.join(root, 'docs', rel), 'utf8'))
const checks = articleChecks(workbook, manifest)
const demoFiles = new Map(linkedDemos(manifest).map(rel => [
  base + rel.split('/').map(encodeURIComponent).join('/'),
  path.join(root, 'docs', rel)
]))

export default defineConfig({
  title: 'Web制作・学習Wiki',
  description: 'HTML・CSSの仕組みと実装を学ぶノート',
  lang: 'ja-JP',
  base,
  head: [
    ['link', favicon(base)],
    analyticsHead(process.env.NODE_ENV === 'production')
  ],
  srcDir: 'docs',
  outDir: 'site',
  cacheDir: '.vitepress/cache',
  appearance: false,
  vite: {
    publicDir: path.join(root, 'public'),
    plugins: [{
      name: 'wiki-demo-pages',
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          const file = demoFiles.get(req.url?.split('?')[0])
          if (!file || !['GET', 'HEAD'].includes(req.method)) return next()
          try {
            const html = withFavicon(readFileSync(file, 'utf8'), base)
            res.setHeader('Content-Type', 'text/html; charset=utf-8')
            res.end(req.method === 'HEAD' ? undefined : html)
          } catch (error) {
            next(error)
          }
        })
      }
    }],
    build: { assetsInlineLimit: 0 },
    // Use the Wiki article tree and omit the unused header menu.
    resolve: {
      alias: [
        { find: './components/VPNav.vue', replacement: path.join(root, '.vitepress/theme/NoHeaderMenu.js') },
        { find: './components/VPSidebar.vue', replacement: path.join(root, '.vitepress/theme/NoHeaderMenu.js') },
        { find: './VPDocFooter.vue', replacement: path.join(root, '.vitepress/theme/ArticleFooter.vue') },
        { find: './VPNavBarHamburger.vue', replacement: path.join(root, '.vitepress/theme/NoHeaderMenu.js') },
        { find: './VPNavScreen.vue', replacement: path.join(root, '.vitepress/theme/NoHeaderMenu.js') },
        { find: './components/VPLocalNav.vue', replacement: path.join(root, '.vitepress/theme/NoHeaderMenu.js') }
      ]
    }
  },
  transformPageData(page) {
    if (checks.has(page.relativePath)) page.frontmatter.sectionChecks = checks.get(page.relativePath)
    const detail = positions.get(page.relativePath)
    if (detail) page.frontmatter.detailNumbers = { chapter: detail.chapter, section: detail.section }
    if (workbook.has(page.relativePath)) {
      page.frontmatter = { layout: 'workbook', sidebar: true, outline: false, ...workbook.get(page.relativePath) }
      page.title = page.frontmatter.chapter?.title ?? '問題集'
    }
    if (isDeckPath(page.relativePath)) {
      page.frontmatter.layout = 'flashcards'
      page.frontmatter.sidebar = true
      page.frontmatter.outline = false
    }
    // The first article does not need a separate Previous: Home card.
    if ('/' + page.relativePath.replace(/\.md$/, '.html') === firstArticle && page.frontmatter.prev === undefined) page.frontmatter.prev = false
    page.title = displayTitle(page.title)
    if (page.frontmatter.title) page.frontmatter.title = displayTitle(page.frontmatter.title)
  },
  cleanUrls: false,
  ignoreDeadLinks: false,
  buildEnd(config) {
    writeLegacyRedirect(config.outDir, base)
    const isStudyPage = rel => isDeckPath(rel) || workbook.has(rel)
    const documents = Object.keys(manifest.files).filter(isStudyPage).map(rel => ({
      path: rel, source: readFileSync(path.join(root, 'docs', rel), 'utf8')
    }))
    const assets = new Set([...(manifest.linked_assets || []), ...deckAssets(documents, manifest, isStudyPage)])
    for (const rel of assets) {
      const target = path.join(config.outDir, rel)
      mkdirSync(path.dirname(target), { recursive: true })
      const source = path.join(root, 'docs', rel)
      if (path.extname(rel).toLowerCase() === '.html') {
        writeFileSync(target, withFavicon(readFileSync(source, 'utf8'), base))
      } else copyFileSync(source, target)
    }
  },
  markdown: {
    anchor: { slugify, permalink: false },
    headers: { slugify },
    toc: { slugify },
    config(md) {
      // Exercise text is rendered separately with raw HTML disabled.
      md.core.ruler.before('block', 'workbook-page', state => {
        if (workbook.has(state.env.relativePath)) state.src = '# 問題集'
      })
      md.use(publicLinks, manifest)
      md.use(displayTitles)
      md.use(animatedImages, manifest, root)
    }
  },
  themeConfig: {
    siteTitle: 'Web制作・学習Wiki',
    sidebar,
    nav: [],
    aside: false,
    outline: false,
    docFooter: { prev: '前の記事', next: '次の記事' },
    sidebarMenuLabel: '記事を選ぶ',
    returnToTopLabel: '上に戻る',
    darkModeSwitchLabel: 'テーマ',
    footer: { message: '学習・制作と並行して更新しています。' }
  }
})
