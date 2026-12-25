import { analyticsHead } from './analytics.mjs'
import { writeLegacyRedirect } from './legacy-redirects.mjs'
import { isDeckPath, deckAssets } from './flashcards.mjs'
import { isExamPath, examEntries } from './exam-paths.mjs'
import { defineConfig } from 'vitepress'
import { readFileSync, mkdirSync, copyFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import manifest from '../sync-manifest.json'
import { publicLinks } from './public-links.mjs'
import { slugify } from './slugify.mjs'
import { articleNumbers, displayTitle, displayTitles, sidebarFolder } from './display-titles.mjs'
import { animatedImages } from './animated-images.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
function pageTitle(rel) {
  const text = readFileSync(path.join(root, 'docs', rel), 'utf8')
  return displayTitle((/^#\s+(.+)/m.exec(text)?.[1] || path.posix.basename(rel, '.md')).replaceAll(String.fromCharCode(96), ''))
}
function makeSidebar() {
  const tree = {}
  for (const rel of Object.keys(manifest.files).sort()) {
    if (!rel.endsWith('.md') || rel === 'index.md' || isExamPath(rel)) continue
    const parts = rel.split('/')
    let node = tree
    for (const part of parts.slice(0, -1)) node = node[part] ||= {}
    node[parts.at(-1)] = rel
  }
  const visit = (node, parents = []) => Object.entries(node).map(([name, value]) => {
    if (typeof value === 'string') {
      return {
        text: pageTitle(value),
        link: '/' + value.replace(/\.md$/, '.html'),
        sectionNumber: articleNumbers(value)?.section
      }
    }
    const folders = [...parents, name]
    const items = visit(value, folders)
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

export default defineConfig({
  title: 'Web制作・学習Wiki',
  description: 'HTML・CSSの仕組みと実装を学ぶノート',
  lang: 'ja-JP',
  base,
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: base + 'favicon.svg' }],
    analyticsHead(process.env.NODE_ENV === 'production')
  ],
  srcDir: 'docs',
  outDir: 'site',
  cacheDir: '.vitepress/cache',
  appearance: false,
  vite: {
    publicDir: path.join(root, 'public'),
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
    const documents = Object.keys(manifest.files).filter(isDeckPath).map(rel => ({
      path: rel, source: readFileSync(path.join(root, 'docs', rel), 'utf8')
    }))
    const assets = new Set([...(manifest.linked_assets || []), ...deckAssets(documents, manifest)])
    for (const rel of assets) {
      const target = path.join(config.outDir, rel)
      mkdirSync(path.dirname(target), { recursive: true })
      copyFileSync(path.join(root, 'docs', rel), target)
    }
  },
  markdown: {
    anchor: { slugify, permalink: false },
    headers: { slugify },
    toc: { slugify },
    config(md) {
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
