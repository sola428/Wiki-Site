import { describe, test, beforeEach, afterEach } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import MarkdownIt from 'markdown-it'
import { ROOT, synchronize, digest, recentArticles, safePath, inside, watchSource } from '../scripts/sync.mjs'
import { checkDocs, checkSite } from '../scripts/check.mjs'
import { slugify } from '../.vitepress/slugify.mjs'
import { localTarget, publicLinks } from '../.vitepress/public-links.mjs'

test('home updates promote only changed lessons and keep dates across repeated syncs', () => {
  const policy = { article_roots: ['articles', '08_暗記'], deny_components: [], deny_files: [], deny_prefixes: [], exclude: [] }
  const files = { 'articles/a.md': digest('Text\n'), 'articles/b.md': digest('Old'), 'articles/c.md': '1' }
  const old = { files, recent_articles: recentArticles(files, null, policy, '2026-01-01') }
  const next = { 'index.md': '2', 'articles/a.md': digest('Text\r\n'), 'articles/b.md': digest('New'), '08_暗記/cards.md': '1', 'articles/pic.svg': '1' }
  const list = recentArticles(next, old, policy, '2026-01-02', rel => rel === 'articles/a.md' ? 'Text\r\n' : 'New')
  assert.deepEqual(list, [{ file: 'articles/b.md', date: '2026-01-02' }, { file: 'articles/a.md', date: '2026-01-01' }])
  assert.deepEqual(recentArticles(next, { files: next, recent_articles: list }, policy, '2026-01-03'), list)
})

test('home retains older pages and promotes a changed article only once', () => {
  const policy = { article_roots: ['articles'], deny_components: [], deny_files: [], deny_prefixes: [], exclude: [] }
  const files = Object.fromEntries(Array.from({ length: 200 }, (_, i) => ['articles/' + i + '.md', digest('first')]))
  const previous = { files, recent_articles: recentArticles(files, null, policy, '2026-01-01') }
  const last = 'articles/199.md'
  const next = { ...files, [last]: digest('changed') }
  const list = recentArticles(next, previous, policy, '2026-01-02', () => 'changed')
  assert.equal(list.length, 200)
  assert.equal(new Set(list.map(item => item.file)).size, 200)
  assert.deepEqual(list[0], { file: last, date: '2026-01-02' })
  assert.deepEqual(list.at(-1), { file: 'articles/198.md', date: '2026-01-01' })
})

describe('one-way sync', () => {
  let base, source, site
  const write = (rel, text) => { const p = path.join(source, rel); fs.mkdirSync(path.dirname(p), { recursive: true }); fs.writeFileSync(p, text) }
  const sync = () => synchronize(source, site, { quiet: true })
  beforeEach(() => {
    fs.mkdirSync(path.join(ROOT, '.local'), { recursive: true })
    base = fs.mkdtempSync(path.join(ROOT, '.local', 'sync-test-'))
    source = path.join(base, 'wiki'); site = path.join(base, 'site-repo')
    fs.mkdirSync(path.join(source, 'articles'), { recursive: true }); fs.mkdirSync(path.join(site, 'config'), { recursive: true })
    fs.writeFileSync(path.join(site, 'config/publish.json'), JSON.stringify({ article_roots: ['articles'], reference_roots: ['references'], asset_roots: ['img'], asset_extensions: ['.svg', '.png'], deny_components: ['下書き'], deny_prefixes: ['.', '00_', '90_'], deny_files: ['AGENTS.md'], exclude: [] }))
    write('articles/日本語.md', '# 日本語\n\n![図](../img/図.svg)\n')
    write('img/図.svg', '<svg xmlns="http://www.w3.org/2000/svg"><rect width="10" height="10"/></svg>')
  })
  afterEach(() => {
    assert.ok(inside(fs.realpathSync(base), path.join(ROOT, '.local')) && base !== path.join(ROOT, '.local'))
    fs.rmSync(base, { recursive: true, force: true })
  })
  test('create, update, rename, delete and restart repair; source remains untouched', () => {
    const original = fs.readFileSync(path.join(source, 'articles/日本語.md'))
    sync()
    assert.deepEqual(fs.readFileSync(path.join(source, 'articles/日本語.md')), original)
    const doc = path.join(site, 'docs/articles/日本語.md'), stamp = fs.statSync(doc).mtimeMs
    sync(); assert.equal(fs.statSync(doc).mtimeMs, stamp)
    write('articles/追加.md', '# 追加'); write('articles/日本語.md', '# 更新'); sync()
    assert.equal(fs.readFileSync(doc, 'utf8'), '# 更新')
    assert.equal(fs.existsSync(path.join(site, 'docs/img/図.svg')), false)
    fs.renameSync(path.join(source, 'articles/追加.md'), path.join(source, 'articles/移動.md'))
    fs.unlinkSync(path.join(source, 'articles/日本語.md')); sync()
    assert.equal(fs.existsSync(doc), false)
    assert.equal(fs.existsSync(path.join(site, 'docs/articles/追加.md')), false)
    assert.ok(fs.existsSync(path.join(site, 'docs/articles/移動.md')))
  })
  test('internal maps, drafts and private directories stay excluded', () => {
    for (const f of ['articles/00_マップ.md', 'articles/90_移行元/古い.md', 'articles/下書き/秘密.md', 'AGENTS.md']) write(f, '# 非公開')
    assert.equal(sync().article_count, 1)
  })

  test('progress follows explicit designations, not edits, copies, or unpublished paths', () => {
    const config = path.join(site, 'config/publish.json')
    fs.writeFileSync(config, JSON.stringify({ ...JSON.parse(fs.readFileSync(config)), sync_progress: true }))
    const folder = '00_Wiki共通/02_再整理/'
    const articles = folder + '02_ファイル一覧(ユーザー用).md'
    const images = folder + '03_画像一覧(ユーザー用).md'
    const output = path.join(site, '.vitepress/wiki-progress-status.json')
    const status = () => JSON.parse(fs.readFileSync(output))
    const articleTable = flag => [
      '| カテゴリ | タイトル | レビュー管理番号（再整理状態） | 更新・確認状況 |',
      '| --- | --- | --- | --- |',
      '| A | [見出し](../../articles/' + encodeURIComponent('日本語') + '.md) | ' + flag + ' | 反映済み |',
      '| A | [秘密](../../private/secret.md) | **概成** | — |',
      '| A | [概成](../../articles/普通.md) | — | 概成指定なし |',
      '| A | [他](../../articles/他.md) | **概成**（r未登録） | — |'
    ].join('\n')
    write('articles/普通.md', '# 概成という言葉')
    write('articles/他.md', '# 他')
    write(articles, articleTable('—'))
    write(images, [
      '| タイトル | ファイル | レビュー管理番号・状態 | 更新・確認状況 |',
      '| --- | --- | --- | --- |',
      '| 図 | [図](../../img/図.svg) | r002 | **概成（保護保存・削除禁止）** |',
      '| 図 | [図](../../img/図.svg) | [r001【概成】](./log.md) | — |',
      '| 非公開 | [図](../../img/secret.svg) | **概成** | — |'
    ].join('\n'))
    sync()
    assert.deepEqual(status(), { asOf: new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Tokyo' }).format(new Date()),
      articles: ['articles/他.md'], images: ['img/図.svg'] })
    assert.ok(!fs.existsSync(path.join(site, 'docs/00_Wiki共通')))
    write(articles, articleTable('—【概成】'))
    sync()
    assert.deepEqual(status().articles, ['articles/他.md', 'articles/日本語.md'])
    write(articles, articleTable('—'))
    write('articles/日本語.md', '# 更新')
    sync()
    assert.deepEqual(status().articles, ['articles/他.md'])
    assert.deepEqual(status().images, [])
    const previous = status()
    write(images, 'Invalid table')
    assert.throws(sync, /Missing progress table/)
    assert.deepEqual(status(), previous)
    fs.unlinkSync(path.join(source, articles))
    assert.throws(sync, /ENOENT/)
    assert.deepEqual(status(), previous)
  })

  test('site pages override selected articles without changing originals or expanding publication', () => {
    const localPage = path.join(site, 'pages/articles/日本語.md')
    fs.mkdirSync(path.dirname(localPage), { recursive: true })
    fs.writeFileSync(localPage, '# サイト用\n\n[用語](../references/用語.md)')
    fs.mkdirSync(path.join(site, 'pages/private'), { recursive: true })
    fs.writeFileSync(path.join(site, 'pages/private/秘密.md'), '# 非公開')
    write('references/用語.md', '# 用語')
    const original = fs.readFileSync(path.join(source, 'articles/日本語.md'))
    const report = sync()
    assert.equal(fs.readFileSync(path.join(site, 'docs/articles/日本語.md'), 'utf8'), '# サイト用\n\n[用語](../references/用語.md)')
    assert.deepEqual(fs.readFileSync(path.join(source, 'articles/日本語.md')), original)
    assert.ok(report.files['references/用語.md'])
    assert.equal(report.files['private/秘密.md'], undefined)
    assert.equal(report.files['img/図.svg'], undefined)
    checkDocs(site)
    write('articles/日本語.md', '# 更新された原本')
    sync()
    assert.ok(fs.readFileSync(path.join(site, 'docs/articles/日本語.md'), 'utf8').startsWith('# サイト用'))
    fs.unlinkSync(localPage)
    sync()
    assert.equal(fs.readFileSync(path.join(site, 'docs/articles/日本語.md'), 'utf8'), '# 更新された原本')
  })
  test('site page overrides retain the existing content and reference checks', () => {
    const localPage = path.join(site, 'pages/articles/日本語.md')
    fs.mkdirSync(path.dirname(localPage), { recursive: true })
    fs.writeFileSync(localPage, '# サイト用\n\n[切れ](消失.md)\n\n<script src="https://example.com/track.js"></script>')
    const report = sync()
    assert.equal(report.missing.length, 1)
    assert.ok(report.errors.some(item => item.kind === 'active-or-external-embed'))
    assert.throws(() => checkDocs(site))
  })
  test('nested site page edits are synchronized by the filesystem watcher', async () => {
    const localPage = path.join(site, 'pages/articles/日本語.md')
    fs.mkdirSync(path.dirname(localPage), { recursive: true })
    fs.writeFileSync(localPage, '# サイト用')
    sync()
    const stop = watchSource(source, site)
    try {
      fs.writeFileSync(localPage, '# 更新したサイト用')
      const doc = path.join(site, 'docs/articles/日本語.md'), end = Date.now() + 5000
      while (fs.readFileSync(doc, 'utf8') !== '# 更新したサイト用' && Date.now() < end) await new Promise(resolve => setTimeout(resolve, 50))
      assert.equal(fs.readFileSync(doc, 'utf8'), '# 更新したサイト用')
      assert.ok(fs.readFileSync(path.join(source, 'articles/日本語.md'), 'utf8').startsWith('# 日本語'))
    } finally { stop() }
  })


  test('explicit site-only pages join the reference graph without creating Wiki originals', () => {
    const guide = 'articles/guide.md', detail = 'articles/detail.md'
    fs.mkdirSync(path.join(site, 'pages/articles'), { recursive: true })
    fs.writeFileSync(path.join(site, 'pages', guide), '# 案内\n\n[方針](detail.md)')
    fs.writeFileSync(path.join(site, 'pages', detail), '# 方針\n\n[本文](日本語.md)')
    fs.writeFileSync(path.join(site, 'pages/articles/unlisted.md'), '# 未指定')
    const configPath = path.join(site, 'config/publish.json'), policy = JSON.parse(fs.readFileSync(configPath))
    policy.site_pages = [guide, detail]
    fs.writeFileSync(configPath, JSON.stringify(policy))
    const original = fs.readFileSync(path.join(source, 'articles/日本語.md'))
    const report = sync()
    assert.equal(report.article_count, 3)
    assert.deepEqual(report.missing, [])
    assert.equal(report.files['articles/unlisted.md'], undefined)
    assert.ok(report.files[guide] && report.files[detail])
    assert.equal(fs.existsSync(path.join(source, guide)), false)
    assert.deepEqual(fs.readFileSync(path.join(source, 'articles/日本語.md')), original)
    checkDocs(site)
  })
  test('only named information pages come from the site, without adding articles or exposing root Wiki files', () => {
    const configPath = path.join(site, 'config/publish.json')
    const policy = JSON.parse(fs.readFileSync(configPath))
    fs.mkdirSync(path.join(site, 'pages'))
    write('privacy.md', '# Private draft')
    write('terms.md', '# Private draft')
    write('updates.md', '# Private draft')
    policy.site_pages = ['terms.md', 'privacy.md', 'updates.md']
    fs.writeFileSync(configPath, JSON.stringify(policy))
    assert.throws(sync, /Site page is missing/)
    fs.writeFileSync(path.join(site, 'pages/terms.md'), '# Terms\n\n[Privacy](./privacy.md)')
    fs.writeFileSync(path.join(site, 'pages/privacy.md'), '# Privacy')
    fs.writeFileSync(path.join(site, 'pages/updates.md'), '# Updates')
    const report = sync()
    assert.equal(report.article_count, 1)
    assert.equal(fs.readFileSync(path.join(site, 'docs/privacy.md'), 'utf8'), '# Privacy')
    assert.equal(fs.readFileSync(path.join(site, 'docs/updates.md'), 'utf8'), '# Updates')
    assert.ok(!report.recent_articles.some(item => item.file === 'updates.md'))
    checkDocs(site)
    policy.site_pages = ['terms.md']
    fs.writeFileSync(configPath, JSON.stringify(policy))
    assert.throws(() => checkDocs(site), /Out of allowlist: privacy.md/)
    fs.writeFileSync(path.join(site, 'pages/other.md'), '# Unlisted')
    fs.writeFileSync(configPath, JSON.stringify({ ...policy, site_pages: ['other.md'] }))
    assert.throws(sync, /outside publication policy/)
  })
  test('site-only pages require an allowed Markdown path and an existing local page', () => {
    const configPath = path.join(site, 'config/publish.json'), policy = JSON.parse(fs.readFileSync(configPath))
    for (const file of ['private/hidden.md', 'articles/00_hidden.md', 'articles/../../outside.md', 'articles/missing.md', 'articles/image.svg']) {
      fs.writeFileSync(configPath, JSON.stringify({ ...policy, site_pages: [file] }))
      assert.throws(sync)
    }
  })
  test('site-only pages retain the existing missing-link and external-embed checks', () => {
    const file = 'articles/guide.md'
    fs.mkdirSync(path.join(site, 'pages/articles'), { recursive: true })
    fs.writeFileSync(path.join(site, 'pages', file), '# 案内\n\n[切れ](missing.md)\n\n<script src="https://example.com/a.js"></script>')
    const configPath = path.join(site, 'config/publish.json'), policy = JSON.parse(fs.readFileSync(configPath))
    fs.writeFileSync(configPath, JSON.stringify({ ...policy, site_pages: [file] }))
    const report = sync()
    assert.equal(report.missing.length, 1)
    assert.ok(report.errors.some(item => item.page === file && item.kind === 'active-or-external-embed'))
    assert.throws(() => checkDocs(site))
  })

  test('only named workbook subjects and public chapter files sync, including the first and last chapter', () => {
    const entry = '09_問題集/01_問題集.md', subject = '09_問題集/01_HTML・CSS'
    const config = path.join(site, 'config/publish.json')
    const policy = JSON.parse(fs.readFileSync(config))
    policy.workbook = { entry, subjects: { [subject]: 'Web制作' } }
    fs.writeFileSync(config, JSON.stringify(policy))
    fs.mkdirSync(path.dirname(path.join(site, 'pages', entry)), { recursive: true })
    fs.writeFileSync(path.join(site, 'pages', entry), '# 問題集')
    assert.ok(sync().files[entry])
    const chapter = subject + '/05_余白.md'
    write(chapter, '# 余白')
    const hidden = [subject + '/下書き/05_余白.md', subject + '/memo.md', subject + '/00_内部.md',
      '09_問題集/02_JS/05_DOM.md', '09_問題集/00_問題集整理マップ.md']
    for (const file of hidden) write(file, '# 内部')
    write('articles/link.md', hidden.map(file => '[確認](../' + file + ')').join(' '))
    const result = sync()
    assert.ok(result.files[chapter])
    for (const file of hidden) assert.equal(result.files[file], undefined)
    checkDocs(site)
    fs.unlinkSync(path.join(source, chapter))
    assert.equal(sync().files[chapter], undefined)
    checkDocs(site)
  })

  test('reference closure cannot bypass the allowlist', () => {
    write('articles/日本語.md', '# 本文\n\n[用語](../references/用語.md)\n\n[秘密](../private/秘密.md)')
    write('references/用語.md', '# 用語'); write('private/秘密.md', '# 秘密')
    const report = sync()
    assert.ok(report.files['references/用語.md'])
    assert.equal(report.files['private/秘密.md'], undefined)
    assert.equal(report.excluded.length, 1)
  })
  test('missing links and external embeds fail publication checks', () => {
    write('articles/日本語.md', '# 本文\n\n[切れ](消失.md)\n\n![外部](https://example.com/track.png)')
    const report = sync()
    assert.equal(report.missing.length, 1); assert.ok(report.errors.length)
    assert.throws(() => checkDocs(site))
  })
  test('fenced and inline code are examples, not image dependencies', () => {
    write('articles/日本語.md', '# 本文\n\n~~~html\n<img src="sample.png">\n~~~\n\n' + String.fromCharCode(96) + '<img src="inline.png">' + String.fromCharCode(96))
    assert.deepEqual(sync().missing, [])
  })
  test('escaping paths and overlapping roots are rejected', () => {
    for (const rel of ['../outside.md', '..\\outside.md', 'C:/private.md']) assert.throws(() => safePath(source, rel))
    assert.throws(() => synchronize(source, path.join(source, 'nested')))
    assert.throws(() => synchronize(source, base))
    assert.equal(localTarget('articles/a.md', '../../outside.md'), '!unsafe:../../outside.md')
  })
  test('unmanaged destination and empty selection retain existing data', () => {
    fs.mkdirSync(path.join(site, 'docs')); fs.writeFileSync(path.join(site, 'docs/manual.md'), 'manual')
    assert.throws(sync); assert.ok(fs.existsSync(path.join(site, 'docs/manual.md')))
    fs.unlinkSync(path.join(site, 'docs/manual.md')); sync()
    fs.unlinkSync(path.join(source, 'articles/日本語.md')); assert.throws(sync)
    assert.ok(fs.existsSync(path.join(site, 'docs/articles/日本語.md')))
  })
  test('Japanese heading fragments retain composed characters', () => {
    assert.equal(slugify('DevToolsで4領域を対応させる'), 'devtoolsで4領域を対応させる')
    assert.equal(slugify('親の幅だけを変えて比べる'.normalize('NFD')), '親の幅だけを変えて比べる')
  })
  test('SVG local paint references are allowed', () => {
    write('img/図.svg', '<svg xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="paint"/></defs><rect style="fill:url(\'#paint\')"/></svg>')
    assert.deepEqual(sync().errors, [])
  })
  test('SVG permits local embedded PNG only on image elements and keeps other references blocked', () => {
    const png = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAusB9Wl6nFAAAAAASUVORK5CYII='
    for (const attribute of ['href', 'xlink:href']) {
      write('img/図.svg', `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink"><image ${attribute}="${png}"/></svg>`)
      assert.deepEqual(sync().errors, [])
    }
    for (const [tag, url] of [
      ['image', 'data:image/svg+xml;base64,PHN2Zz48c2NyaXB0Lz48L3N2Zz4='],
      ['image', 'data:image/png;base64,PHNjcmlwdC8+'],
      ['image', 'data:image/png;base64,INVALID!'],
      ['a', png], ['image', 'https://example.com/a.png']
    ]) {
      write('img/図.svg', `<svg xmlns="http://www.w3.org/2000/svg"><${tag} href="${url}"/></svg>`)
      assert.equal(sync().errors[0]?.kind, 'external-svg-reference')
    }
    write('img/図.svg', `<svg xmlns="http://www.w3.org/2000/svg"><image href="data:image/png;base64,${'A'.repeat(1000)}"/></svg>`)
    assert.ok(sync().errors[0].target.length <= 241)
  })
  test('SVG script, external reference and invalid XML are rejected', () => {
    write('img/図.svg', '<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script><image href="https://example.com/image.png"/></svg>')
    assert.deepEqual(new Set(sync().errors.map(e => e.kind)), new Set(['active-svg', 'external-svg-reference']))
    write('img/図.svg', '<svg><g></svg>'); assert.throws(sync)
  })
  test('edited output is detected', () => {
    sync(); fs.writeFileSync(path.join(site, 'docs/articles/日本語.md'), '# 手編集')
    assert.throws(() => checkDocs(site))
  })
  test('watching config picks up link corrections and publication changes', async () => {
    const article = 'articles/日本語.md'
    const doc = path.join(site, 'docs', article)
    const policyFile = path.join(site, 'config/publish.json')
    const waitFor = async condition => {
      const end = Date.now() + 5000
      while (!condition() && Date.now() < end) await new Promise(resolve => setTimeout(resolve, 50))
      assert.ok(condition())
    }
    write('articles/another.md', '# Another')
    write('img/new.svg', '<svg xmlns="http://www.w3.org/2000/svg"/>')
    sync()
    const stop = watchSource(source, site)
    try {
      const fix = { page: article, from: '../img/図.svg', to: '../img/new.svg' }
      fs.writeFileSync(path.join(site, 'config/site-links.json'), JSON.stringify([fix]))
      await waitFor(() => fs.readFileSync(doc, 'utf8').includes(fix.to))
      const policy = JSON.parse(fs.readFileSync(policyFile, 'utf8'))
      policy.exclude.push(article)
      fs.writeFileSync(policyFile, JSON.stringify(policy))
      await waitFor(() => !fs.existsSync(doc))
      checkDocs(site)
    } finally { stop() }
  })
  test('actual filesystem watcher handles saves within 5 seconds', async () => {
    sync()
    const stop = watchSource(source, site)
    try {
      write('articles/新規.md', '# 保存テスト')
      const end = Date.now() + 5000
      while (!fs.existsSync(path.join(site, 'docs/articles/新規.md')) && Date.now() < end) await new Promise(r => setTimeout(r, 50))
      assert.equal(fs.readFileSync(path.join(site, 'docs/articles/新規.md'), 'utf8'), '# 保存テスト')
    } finally { stop() }
  })
  test('VitePress links retain public destinations and neutralize unpublished ones', () => {
    const renderer = new MarkdownIt().use(publicLinks, { files: { 'articles/別.md': 'hash' } })
    const html = renderer.render('[公開](別.md) [秘密](../private/秘密.md)', { relativePath: 'articles/日本語.md' })
    assert.ok(html.includes('href="' + encodeURIComponent('別') + '.md"'))
    assert.equal((html.match(/<a /g) || []).length, 1)
    assert.ok(!html.includes('href="../private/秘密.md"'))
    assert.ok(html.includes('class="unavailable"'))
  })
  test('linked HTML demos keep an active article link and publish as standalone pages', () => {
    const config = path.join(site, 'config/publish.json')
    const policy = JSON.parse(fs.readFileSync(config, 'utf8'))
    fs.writeFileSync(config, JSON.stringify({ ...policy, demo_roots: ['demos/html-css'] }))
    const demo = 'demos/html-css/width.html'
    const demoHtml = '<iframe title="Preview"></iframe><img src="data:image/svg+xml,%3Csvg%2F%3E"><script>document.title = "Demo"</script>'
    write(demo, demoHtml)
    write('demos/html-css/unlinked.html', '<h1>Unlinked draft</h1>')
    write('private/internal.html', '<h1>Private</h1>')
    const article = '[実演](../demos/html-css/width.html) [非公開](../private/internal.html)'
    write('articles/日本語.md', article)

    const report = sync()
    assert.deepEqual(report.linked_assets, [demo])
    assert.deepEqual(Object.keys(report.files).filter(rel => rel.endsWith('.html')), [demo])
    assert.equal(fs.readFileSync(path.join(site, 'docs', demo), 'utf8'), demoHtml)
    assert.doesNotThrow(() => checkDocs(site))
    const renderer = new MarkdownIt().use(publicLinks, report)
    const rendered = renderer.render(article, { relativePath: 'articles/日本語.md' })
    assert.match(rendered, /href="\.\.\/demos\/html-css\/width\.html" class="demo-link" target="_blank" rel="noopener noreferrer"/)
    assert.match(rendered, />実演で確認する<\/a>/)
    assert.match(rendered, /class="unavailable"/)

    const out = path.join(site, 'site')
    const builtDemo = path.join(out, demo)
    fs.mkdirSync(path.dirname(builtDemo), { recursive: true })
    fs.writeFileSync(path.join(out, 'index.html'), '<a href="demos/html-css/width.html">実演</a>')
    assert.throws(() => checkSite(site), /missing built target/)
    fs.writeFileSync(builtDemo, demoHtml)
    assert.equal(checkSite(site).pages, 2)
    fs.writeFileSync(path.join(out, 'index.html'), '<span class="unavailable">実演</span>')
    assert.throws(() => checkSite(site), /Missing article link to demo/)
    fs.writeFileSync(builtDemo, '<iframe title="Preview" src="https://example.com"></iframe>')
    assert.throws(() => checkSite(site), /Unexpected active embed/)
  })
  test('built links must point to sections created by the linked workbook demo', () => {
    const demo = 'demos/html-css/quiz.html'
    const config = path.join(site, 'config/publish.json')
    const policy = JSON.parse(fs.readFileSync(config, 'utf8'))
    fs.writeFileSync(config, JSON.stringify({ ...policy, demo_roots: ['demos/html-css'] }))
    const html = `<div id="questions"></div><script>
const qs=[{"id":"EX-000028"},{"id":"EX-000029"},{"id":"EX-000030"}];
const $ = s => document.querySelector(s);
for (const q of qs) {
  const section = document.createElement('section');
  section.id = q.id;
  $('#questions').append(section);
}
</script>`
    write(demo, html)
    write('articles/日本語.md', `[実演](../${demo}#EX-000028)`)
    sync()
    const out = path.join(site, 'site'), file = path.join(out, demo)
    fs.mkdirSync(path.dirname(file), { recursive: true })
    const links = ['EX-000028', 'EX-000029', 'EX-000030'].map(id => `<a href="${demo}#${id}">実演</a>`).join('')
    fs.writeFileSync(path.join(out, 'index.html'), links)
    fs.writeFileSync(file, html)
    assert.equal(checkSite(site).pages, 2)
    for (const broken of [
      html.replace('EX-000029', 'EX-000099'),
      html.replace('section.id = q.id;', '// section.id = q.id;'),
      html.replace('id="questions"', 'id="other"'),
      html.replace("$('#questions').append(section);", ''),
      html.replace('const qs=[', 'const qs=[bad,'),
    ]) {
      fs.writeFileSync(file, broken)
      assert.throws(() => checkSite(site), /missing built anchor: .*#EX-000029/)
    }
  })
  test('multiple demos keep distinct names and article links stay in the same tab', () => {
    const demos = ['demos/width.html', 'demos/height.html']
    const files = { 'articles/next.md': 'hash', 'demos/width.html': 'hash', 'demos/height.html': 'hash' }
    const renderer = new MarkdownIt().use(publicLinks, { files, linked_assets: demos })
    const text = '[幅の比較](../demos/width.html)\n\n[高さの比較](../demos/height.html)\n\n[次へ](next.md)'
    const html = renderer.render(text, { relativePath: 'articles/box.md' })
    assert.equal((html.match(/target="_blank"/g) || []).length, 2)
    assert.match(html, />幅の比較<\/a>/)
    assert.match(html, />高さの比較<\/a>/)
    assert.match(html, /<a href="next.md">次へ<\/a>/)
  })
  test('built links, anchors, site prefix and external scripts are checked', () => {
    const out = path.join(site, 'site'); fs.mkdirSync(out)
    fs.writeFileSync(path.join(out, 'app.js'), '')
    fs.writeFileSync(path.join(out, 'index.html'), '<h1 id="見出し">本文</h1><a href="/Wiki-Site/#見出し">移動</a><script src="/Wiki-Site/app.js"></script>')
    assert.equal(checkSite(site, '/Wiki-Site/').pages, 1)
    fs.writeFileSync(path.join(out, 'index.html'), '<a href="/Wiki-Site/#不存在">切れ</a>')
    assert.throws(() => checkSite(site, '/Wiki-Site/'))
    fs.writeFileSync(path.join(out, 'index.html'), '<script src="https://example.com/track.js"></script>')
    assert.throws(() => checkSite(site, '/Wiki-Site/'))
  })
  test('only the approved Google tag script URL is allowed as an external resource', () => {
    const out = path.join(site, 'site'); fs.mkdirSync(out)
    const index = path.join(out, 'index.html')
    const url = 'https://www.googletagmanager.com/gtm.js?id=GTM-MHTPSCW9'
    fs.writeFileSync(index, `<head><script async src="${url}"></script></head>`)
    assert.equal(checkSite(site, '/Wiki-Site/').pages, 1)
    for (const html of [
      `<script src="${url.replace('MHTPSCW9', 'OTHER')}"></script>`,
      `<script src="${url}&extra=1"></script>`,
      `<script src="${url.replace('https:', 'http:')}"></script>`,
      `<script src="${url.replace('www.googletagmanager.com', 'www.googletagmanager.com.example.com')}"></script>`,
      `<img src="${url}">`,
      `<link rel="stylesheet" href="${url}">`
    ]) {
      fs.writeFileSync(index, html)
      assert.throws(() => checkSite(site, '/Wiki-Site/'), /external resource/)
    }
  })
})
