import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import path from 'node:path'
import MarkdownIt from 'markdown-it'
import { articleNumbers, chapterIn, displayTitle, displayTitles, sidebarFolder } from '../.vitepress/display-titles.mjs'
import { detailPositions } from '../.vitepress/detail-chapters.mjs'
import { animationInfo } from '../.vitepress/animation-info.mjs'
import { animatedImages } from '../.vitepress/animated-images.mjs'
import { createAnimationClock } from '../.vitepress/theme/animation-clock.mjs'
import { ROOT } from '../scripts/sync.mjs'
const FIXTURES = path.join(ROOT, 'tests/fixtures')
const fixtureManifest = { files: Object.fromEntries([
  '02_09_02_列を2本にする.svg', '01_05_07_上下の負のmargin_上下指定.svg'
].map(name => ['06_画像/02_img/html-css/' + name, {}])) }

test('navigation preserves the original category names and keeps subject numbers out of the menu', () => {
  for (const [name, text] of [['01_導入', '導入'], ['02_基礎', '基礎'], ['03_詳細', '詳細'], ['04_参照', '辞書'], ['08_暗記', '暗記']]) {
    assert.deepEqual(sidebarFolder([name]), { text })
  }
  assert.deepEqual(sidebarFolder(['02_基礎', '12_Figma']), { text: 'Figma' })
})

test('sidebar and article use the same source chapter, including gaps and nested topics', () => {
  const folders = ['01_導入', '01_HTML・CSS']
  for (const number of [5, 8, 9, 11]) {
    const path = [...folders, String(number).padStart(2, '0') + '_レイアウト']
    assert.deepEqual(sidebarFolder(path), { text: 'レイアウト', chapterNumber: number })
    assert.equal(chapterIn([...path, 'Grid']).number, number)
    assert.deepEqual(sidebarFolder([...path, 'Grid']), { text: 'Grid' })
  }
  assert.deepEqual(sidebarFolder([...folders, '00_概要']), { text: '概要' })
})

test('section numbers follow article filenames even with gaps and nested folders', () => {
  assert.deepEqual(articleNumbers('01_導入/01_HTML・CSS/05_ボックス/01_幅.md'), { chapter: 5, section: 1 })
  assert.deepEqual(articleNumbers('02_基礎/01_HTML・CSS/11_Grid/08_配置.md'), { chapter: 11, section: 8 })
  assert.deepEqual(articleNumbers('03_詳細/01_HTML・CSS/09_レイアウト/Grid/12_親子.md'), { chapter: 9, section: 12 })
  for (const path of ['08_暗記/02_HTML.md', '02_基礎/12_Figma/01_操作.md',
    '02_基礎/01_HTML・CSS/09_レイアウト/00_概要.md', '02_基礎/01_HTML・CSS/09_レイアウト/1frの幅.md']) {
    assert.equal(articleNumbers(path), undefined)
  }
})

test('detail navigation follows basic chapters and numbers only published sections in configured order', () => {
  const prefix = '03_詳細/01_HTML・CSS/'
  const first = '09_レイアウト/Grid/12_親子.md', second = '02_幅.md', other = '06_float.md'
  const paths = [
    '02_基礎/01_HTML・CSS/09_レイアウト/01_配置.md',
    '02_基礎/01_HTML・CSS/11_Grid/04_列.md',
    prefix + second, prefix + other, prefix + first
  ]
  const positions = detailPositions(paths, { 11: [first, '03_未公開.md', second], 9: [other] })
  assert.deepEqual(positions.get(prefix + first), { chapter: 11, section: 1, menuPath: prefix + '11_Grid/0001' })
  assert.deepEqual(positions.get(prefix + second), { chapter: 11, section: 2, menuPath: prefix + '11_Grid/0002' })
  assert.equal(positions.get(prefix + other).section, 1)
  assert.equal(positions.size, 3)
  assert.throws(() => detailPositions(paths, { 9: [other], 11: [other] }), /Duplicate detail/)
  assert.throws(() => detailPositions(paths, { 7: [other] }), /Missing basic chapter/)
})

test('remove article prefixes without losing meaningful numbers or changing anchors', () => {
  for (const title of ['01_題名', '04\\_題名', '⑦ 題名', '㊿ 題名', '01. 題名']) assert.equal(displayTitle(title), '題名')
  for (const title of ['1frなのに列が広がる', '100%の幅', 'HTML5', '第2章', '上から3番目']) assert.equal(displayTitle(title), title)
  const md = new MarkdownIt().use(displayTitles)
  md.core.ruler.push('existing-anchor', state => {
    for (const token of state.tokens) if (token.type === 'heading_open') token.attrSet('id', 'existing-anchor')
  })
  const html = md.render('# ⑦ 負のmargin\n\n## 1. 手順\n\n1. 操作\n')
  assert.match(html, /<h1 id="existing-anchor">負のmargin<\/h1>/)
  assert.match(html, /<h2 id="existing-anchor">1\. 手順<\/h2>/)
  assert.match(html, /<li>操作<\/li>/)
})

test('derive readable stops from CSS captions and SMIL geometry', () => {
  const source = fs.readFileSync(path.join(FIXTURES, 'docs/06_画像/02_img/html-css/02_09_02_列を2本にする.svg'), 'utf8')
  assert.deepEqual(animationInfo(source), { duration: 22, steps: [0, 11.25, 16.75] })
  const margin = fs.readFileSync(path.join(FIXTURES, 'docs/06_画像/02_img/html-css/01_05_07_上下の負のmargin_上下指定.svg'), 'utf8')
  assert.deepEqual(animationInfo(margin), { duration: 31.5, steps: [0.5, 6.5, 10.5, 16, 23.5] })
  assert.equal(animationInfo('<svg><rect width="10"/></svg>'), null)
  const manifest = fixtureManifest
  let count = 0
  for (const rel of Object.keys(manifest.files).filter(p => p.endsWith('.svg'))) {
    const info = animationInfo(fs.readFileSync(path.join(FIXTURES, 'docs', rel), 'utf8'))
    if (!info) continue
    count++
    assert.ok(info.steps.length >= 2, rel)
    assert.ok(info.steps.every((n, i) => n >= 0 && n < info.duration && (!i || n > info.steps[i - 1])), rel)
  }
  assert.ok(count >= 1)
})

test('enhance only animated image references while keeping VitePress asset processing', () => {
  const manifest = fixtureManifest
  const md = new MarkdownIt().use(animatedImages, manifest, FIXTURES)
  const html = md.render('![図](../06_画像/02_img/html-css/02_09_02_列を2本にする.svg)\n\n![静止図](../img/static.svg)', { relativePath: 'articles/test.md' })
  assert.match(html, /<AnimationPlayer :duration="22" :steps="\[0,11\.25,16\.75\]">/)
  assert.match(html, /<img src="[^"]+" alt="図">/)
  assert.equal((html.match(/<AnimationPlayer/g) || []).length, 1)
  assert.match(html, /<img src="..\/img\/static.svg" alt="静止図">/)
  const linked = md.render('[比較図](../06_画像/02_img/html-css/02_09_02_列を2本にする.svg)', { relativePath: 'articles/test.md' })
  assert.match(linked, /<a href=/)
  assert.match(linked, /<AnimationPlayer/)
  const repeated = md.render('[比較図](../06_画像/02_img/html-css/02_09_02_列を2本にする.svg)\n\n![図](../06_画像/02_img/html-css/02_09_02_列を2本にする.svg)', { relativePath: 'articles/test.md' })
  assert.equal((repeated.match(/<AnimationPlayer/g) || []).length, 1)
})

test('CSS and SMIL pause, resume and step together without duplicate clocks', () => {
  let smilTime, latest, callback, requestCount = 0, cancelled = 0, paused = 0
  const animations = [{ currentTime: null, pause() { paused++ } }, { currentTime: null, pause() { paused++ } }]
  const svg = { getAnimations: () => animations, pauseAnimations() { paused++ }, setCurrentTime(t) { smilTime = t } }
  const clock = createAnimationClock(svg, { duration: 22, steps: [0, 11.25, 16.75],
    onChange: state => { latest = state }, requestFrame: cb => { callback = cb; return ++requestCount }, cancelFrame: () => { cancelled++ } })
  assert.equal(paused, 3)
  assert.equal(latest.playing, false)
  assert.equal(smilTime, 0)
  clock.step()
  assert.equal(smilTime, 11.25)
  assert.ok(animations.every(a => a.currentTime === 11250))
  clock.play(); clock.play()
  assert.equal(requestCount, 1)
  callback(1000); callback(2000)
  assert.equal(smilTime, 12.25)
  assert.ok(animations.every(a => a.currentTime === 12250))
  clock.pause()
  assert.equal(latest.playing, false)
  assert.equal(cancelled, 1)
  callback(3000)
  assert.equal(smilTime, 12.25)
  clock.step(); assert.equal(smilTime, 16.75)
  clock.step(); assert.equal(smilTime, 0)
  clock.step(-1); assert.equal(smilTime, 16.75)
  clock.play(); clock.destroy()
  assert.equal(latest.playing, false)
  assert.equal(cancelled, 2)
})
