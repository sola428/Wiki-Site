import fs from 'node:fs'
import path from 'node:path'
import { parse } from 'parse5'
import { ROOT, allowed, allowedDemo, allowedSiteInfoPage, allowedWorkbook, digest, inside, safePath, walkHtml } from './sync.mjs'

export function allFiles(root) {
  const files = []
  for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
    const full = path.join(root, entry.name)
    if (entry.isSymbolicLink()) throw new Error('Symlink in generated output: ' + full)
    if (entry.isDirectory()) files.push(...allFiles(full))
    else files.push(full)
  }
  return files
}
export function checkDocs(root = ROOT) {
  const report = JSON.parse(fs.readFileSync(path.join(root, 'sync-manifest.json'), 'utf8'))
  const policy = JSON.parse(fs.readFileSync(path.join(root, 'config', 'publish.json'), 'utf8'))
  const docs = path.join(root, 'docs'), problems = [...report.missing, ...report.errors]
  const actual = new Set(allFiles(docs).map(f => path.relative(docs, f).split(path.sep).join('/')).filter(f => f !== '.wiki-site-owned'))
  const expected = Object.keys(report.files)
  const linkedAssets = new Set(report.linked_assets)
  for (const rel of actual) if (!Object.hasOwn(report.files, rel)) problems.push('Unexpected docs file: ' + rel)
  for (const rel of expected) {
    const roots = rel.endsWith('.md') ? [...policy.article_roots, ...policy.reference_roots] : policy.asset_roots
    const inScope = rel.toLowerCase().endsWith('.html')
      ? linkedAssets.has(rel) && allowedDemo(rel, policy)
      : allowed(rel, roots, policy) || allowedWorkbook(rel, policy) || allowedSiteInfoPage(rel, policy)
    if (rel !== 'index.md' && !inScope) problems.push('Out of allowlist: ' + rel)
    const file = safePath(docs, rel)
    if (!actual.has(rel) || digest(fs.readFileSync(file)) !== report.files[rel]) problems.push('Edited or missing generated file: ' + rel)
  }
  if (problems.length) throw new Error(JSON.stringify(problems, null, 2))
  console.log('Publication scope OK: ' + report.article_count + ' articles, ' + report.asset_count + ' assets, ' + report.corrections.length + ' site-only link corrections')
  return report
}
// The workbook demo creates one section per question. Read its JSON without running demo code.
function collectQuizAnchors(script, ids) {
  const data = script.match(/^\s*const\s+qs\s*=\s*(\[[\s\S]*?\])\s*;\s*$/m)
  if (!data) return
  const loop = script.match(/^([ \t]*)for\s*\(\s*const\s+q\s+of\s+qs\s*\)\s*\{([\s\S]*?)^\1\}/m)?.[2]
  if (!loop || !/^\s*const\s+section\s*=\s*document\.createElement\(['"]section['"]\)/m.test(loop)
    || !/(?:^|;)\s*section\.id\s*=\s*q\.id\s*;/m.test(loop)
    || !/^\s*\$\(['"]#questions['"]\)\.append\(section\)/m.test(loop)) return
  let questions
  try { questions = JSON.parse(data[1]) } catch { return }
  for (const q of questions) {
    if (typeof q?.id === 'string' && /^EX-\d{6}$/.test(q.id)) ids.add(q.id)
  }
}
export function inspectPage(html, { demo = false } = {}) {
  const ids = new Set(), refs = [], issues = [], icons = []
  walkHtml(parse(html), (node, a) => {
    if (a.id) ids.add(a.id)
    if (demo && node.tagName === 'script' && !a.type && !Object.hasOwn(a, 'src') && ids.has('questions')) {
      collectQuizAnchors(node.childNodes[0]?.value ?? '', ids)
    }
    if (node.tagName === 'link' && /(?:^|\s)icon(?:\s|$)/i.test(a.rel)) icons.push(a.href)
    for (const key of ['href', 'src', 'data', 'poster']) if (a[key]) refs.push({ tag: node.tagName, key, ref: a[key] })
    const demoFrame = demo && node.tagName === 'iframe' && !Object.hasOwn(a, 'src') && !Object.hasOwn(a, 'srcdoc')
    if ((!demoFrame && ['iframe', 'object', 'embed'].includes(node.tagName)) || Object.keys(a).some(k => k.startsWith('on'))) issues.push('Unexpected active embed: ' + node.tagName)
  })
  return { ids, refs, issues, icons }
}
export function checkSite(root = ROOT, base = process.env.SITE_BASE || '/') {
  const site = path.join(root, 'site')
  if (!fs.existsSync(path.join(site, 'index.html'))) throw new Error('Build first: site/index.html missing')
  const manifestFile = path.join(root, 'sync-manifest.json')
  const manifest = fs.existsSync(manifestFile) ? JSON.parse(fs.readFileSync(manifestFile, 'utf8')) : {}
  const policy = JSON.parse(fs.readFileSync(path.join(root, 'config', 'publish.json'), 'utf8'))
  const demos = new Set((manifest.linked_assets || []).filter(rel => allowedDemo(rel, policy)))
  const unlinkedDemos = new Set(demos)
  const checkFavicon = fs.existsSync(path.join(root, 'public', 'favicon.svg'))
  const paths = allFiles(site), pages = new Map(), problems = [], targets = new Map()
  const relative = f => path.relative(site, f).split(path.sep).join('/')
  for (const file of paths.filter(f => f.endsWith('.html'))) {
    const rel = relative(file)
    const page = inspectPage(fs.readFileSync(file, 'utf8'), { demo: demos.has(rel) })
    if (checkFavicon && (page.icons.length !== 1 || page.icons[0] !== base + 'favicon.svg')) {
      problems.push(rel + ': expected one link to the shared favicon')
    }
    pages.set(rel, page)
    problems.push(...page.issues.map(x => rel + ': ' + x))
  }
  let count = 0
  for (const [rel, page] of pages) {
    for (const { tag, key, ref } of page.refs) {
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(ref)) {
        const googleTag = tag === 'script' && key === 'src' && ref === 'https://www.googletagmanager.com/gtm.js?id=GTM-MHTPSCW9'
        const demoImage = demos.has(rel) && tag === 'img' && key === 'src' && /^data:image\/svg\+xml[,;]/i.test(ref)
        if (!googleTag && !demoImage && (tag !== 'a' || !/^https?:|^mailto:/i.test(ref))) problems.push(rel + ': external resource or unsupported scheme: ' + ref.slice(0, 180))
        continue
      }
      const u = new URL(ref, 'https://local.invalid' + base + rel)
      let route = decodeURIComponent(u.pathname)
      if (!route.startsWith(base)) { problems.push(rel + ': link outside base: ' + ref); continue }
      route = route.slice(base.length)
      if (!targets.has(route)) {
        let file = path.join(site, route)
        if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html')
        targets.set(route, { exists: inside(file, site) && fs.existsSync(file) && fs.statSync(file).isFile(), normalized: relative(file) })
      }
      const target = targets.get(route)
      if (tag === 'a' && key === 'href' && !demos.has(rel)) unlinkedDemos.delete(target.normalized)
      if (!target.exists) problems.push(rel + ': missing built target: ' + ref)
      else if (u.hash && pages.has(target.normalized) && !pages.get(target.normalized).ids.has(decodeURIComponent(u.hash.slice(1)))) problems.push(rel + ': missing built anchor: ' + ref)
      count++
    }
  }
  for (const rel of unlinkedDemos) problems.push('Missing article link to demo: ' + rel)
  for (const file of paths.filter(f => f.endsWith('.css'))) {
    const css = fs.readFileSync(file, 'utf8')
    if (/@import|url\(\s*["']?(?:https?:|\/\/)/i.test(css)) problems.push(relative(file) + ': external CSS resource')
    for (const match of css.matchAll(/url\(\s*([^)]*)\)/gi)) {
      const ref = match[1].trim().replace(/^["']|["']$/g, '')
      if (!ref || ref.startsWith('data:') || ref.startsWith('#')) continue
      const route = decodeURIComponent(new URL(ref, 'https://local.invalid' + base + relative(file)).pathname)
      const target = path.join(site, route.slice(base.length))
      if (!route.startsWith(base) || !inside(target, site) || !fs.existsSync(target)) problems.push(relative(file) + ': missing CSS resource: ' + ref)
    }
  }
  if (problems.length) throw new Error(problems.slice(0, 50).join('\n'))
  const result = { pages: pages.size, references: count, javascriptFiles: paths.filter(f => f.endsWith('.js')).length }
  console.log('Built site OK: ' + result.pages + ' HTML pages, ' + count + ' internal references; local resources and the approved Google tag only, no external embeds')
  return result
}
