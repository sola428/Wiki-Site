import MarkdownIt from 'markdown-it'
import { localTarget } from './public-links.mjs'
import { studyRenderer } from './flashcards.mjs'
import { displayTitle } from './display-titles.mjs'

const markdown = new MarkdownIt()
const fields = new Map([
  ['問題', 'question'], ['達成条件', 'requirements'], ['初期コード', 'initial'],
  ['完成見本', 'example'], ['ヒント', 'hint'], ['解答例', 'answer'],
  ['解説', 'explanation'], ['正解の判断基準', 'criteria'], ['参照', 'reference'],
  ['選択肢', 'options'], ['正解', 'correct'], ['比較表示', 'comparison']
])

// Allow only the declarations our comparison diagrams can represent.
// Never use a question's raw text as a style, script or HTML template.
function previewStyle(css, fail) {
  const style = {}
  for (const part of css.trim().replace(/;$/, '').split(';')) {
    const match = /^(margin|padding|justify-content)\s*:\s*(.+)$/.exec(part.trim())
    if (!match) fail('比較表示で使えない指定: ' + part)
    const [, key, value] = match
    const valid = key === 'justify-content'
      ? /^(flex-start|flex-end|center|space-between|space-around|space-evenly)$/.test(value)
      : /^(?:0|[1-9]|[1-3]\d|40)px$/.test(value)
    if (!valid || Object.hasOwn(style, key)) fail('比較表示の値または重複を確認してください: ' + part)
    style[key] = value
  }
  return style
}

// Read only the supported diagrams. No free-form CSS or HTML from options.
function readDiagram(text, choices, correct, reject) {
  const [name, ...args] = text.split(/\s+/)
  const px = (value, min, max) => {
    if (!/^(0|[1-9]\d{0,2})px$/.test(value)) reject('寸法は整数のpxで指定してください')
    const n = parseInt(value, 10)
    if (n < min || n > max) reject('実演の範囲外です: ' + value)
    return n
  }
  const expectOne = matches => {
    const answers = choices.filter(matches)
    if (answers.length !== 1 || answers[0].key !== correct) reject('実演と正解が一致しません')
  }
  if (name === '親子の幅' && args.length === 3) {
    const outer = px(args[0], 1, 600)
    const max = px(args[1], 1, 600)
    if (!/^(?:[1-9]\d?|100)%$/.test(args[2])) reject('子の幅は1〜100%の整数で指定してください')
    const percent = parseInt(args[2], 10)
    const parent = Math.min(outer, max)
    const child = parent * percent / 100
    if (!Number.isInteger(child)) reject('子の幅が整数のpxになる条件を指定してください')
    for (const option of choices) {
      const parts = /^親 +(\d+px) *／ *子 +(\d+px)$/.exec(option.text)
      if (!parts) reject('親、子の順に幅を指定してください')
      option.prediction = parts.slice(1).map(value => px(value, 1, outer))
    }
    if (new Set(choices.map(o => o.prediction.join())).size !== 4) reject('親子の幅の予想が重複しています')
    expectOne(({ prediction: [p, c] }) => p === parent && c === child)
    return { type: 'nestedWidth', outer, max, percent }
  }
  if (name === 'spanの幅' && args.length === 2) {
    const outer = px(args[0], 80, 600)
    const width = px(args[1], 80, outer)
    // Each pair describes whether inline and inline-block reach the declared width, in that order.
    const predictions = new Map([
      [`両方とも${width}pxになる`, [true, true]],
      [`inline-block だけが${width}pxになる`, [false, true]],
      [`inline だけが${width}pxになる`, [true, false]],
      ['両方とも文字の幅のまま', [false, false]]
    ])
    for (const option of choices) {
      if (!predictions.has(option.text)) reject('spanの種類と指定幅を確認してください')
      option.prediction = predictions.get(option.text)
    }
    expectOne(({ prediction: [inline, inlineBlock] }) => !inline && inlineBlock)
    return { type: 'spanWidth', outer, width }
  }
  if (name === 'カード間隔' && args.length === 1) {
    const size = px(args[0], 1, 40)
    for (const option of choices) {
      const parts = /^(左|右)のカードの(左|右)側に (padding|margin) を(\d+px)$/.exec(option.text)
      if (!parts || parts[4] !== args[0]) reject('カードと辺、余白の種類と寸法を確認してください')
      const [, card, side, prop] = parts
      option.card = card === '左' ? 0 : 1
      option.edge = prop + (side === '左' ? 'Left' : 'Right')
    }
    expectOne(o => o.edge === (o.card === 0 ? 'marginRight' : 'marginLeft'))
    return { type: 'cards', size }
  }
  if (name === '背景色' && args.length === 6) {
    const [inside, outside, ...areas] = args
    if (!['内', '外', '両方', 'なし'].every(s => areas.includes(s))) reject('背景色の範囲を確認してください')
    choices.forEach((o, i) => { o.area = areas[i] })
    expectOne(o => o.area === '内')
    return { type: 'paint', padding: px(inside, 1, 40), margin: px(outside, 1, 40) }
  }
  if (name === '親子の相殺' && args.length === 3 && ['内外', '指定値'].includes(args[2])) {
    const [parent, child] = args.slice(0, 2).map(n => px(n, 0, 60))
    const specified = args[2] === '指定値'
    const pattern = specified ? /^子 +([0-9]+px) *／ *外側 +([0-9]+px)$/ : /^外側 +([0-9]+px) *／ *内側 +([0-9]+px)$/
    for (const option of choices) {
      const parts = pattern.exec(option.text)
      if (!parts) reject('親子の余白の選択肢を確認してください')
      const [first, second] = parts.slice(1).map(n => px(n, 0, 120))
      option.prediction = specified
        ? { child: first, outside: second, inside: 0 }
        : { child, outside: first, inside: second }
    }
    if (new Set(choices.map(o => JSON.stringify(o.prediction))).size !== 4) reject('親子の予想が重複しています')
    expectOne(({ prediction: p }) => p.child === child && p.outside === Math.max(parent, child) && p.inside === 0)
    return { type: 'parent', parent, child, specified }
  }
  if (name === '親子の距離' && args.length === 3) {
    const [parent, child] = args.slice(0, 2).map(n => px(n, 0, 60))
    const padding = px(args[2], 1, 40)
    for (const option of choices) {
      const parts = /^親から (\d+px) ／ 前から (\d+px)$/.exec(option.text)
      if (!parts) reject('親から、前からの順に距離を指定してください')
      const [inside, total] = parts.slice(1).map(n => px(n, 0, 120))
      if (total < inside) reject('前の要素からの距離を確認してください')
      option.prediction = { outside: total - inside, inside }
    }
    expectOne(({ prediction }) => prediction.outside === parent && prediction.inside === padding + child)
    return { type: 'parentEdges', parent, child, padding }
  }
  if (name === '親の指定' && args.length === 3) {
    const [parent, child] = args.slice(0, 2).map(n => px(n, 0, 60))
    const target = px(args[2], 0, 120)
    for (const option of choices) {
      const edge = /^border-(top|bottom): (\d+px) solid #f2ed20;$/.exec(option.text)
      const space = /^(margin|padding)-top: (\d+px);$/.exec(option.text)
      if (edge) option.change = { [edge[1]]: px(edge[2], 1, 8) }
      else if (space) option.change = { [space[1]]: px(space[2], 1, space[1] === 'margin' ? 60 : 40) }
      else reject('親に加える指定を確認してください')
    }
    // The child must be below the parent, with no padding.
    expectOne(({ change }) => change.top && parent + change.top + child === target)
    return { type: 'parentEdges', parent, child, target }
  }
  const flex = name === 'ブロックとFlex'
  if ((flex && args.length === 2) || (name === '上下の相殺' && args.length === 4)) {
    const [bottom, ...tops] = args.map(n => px(n, 0, 60))
    const gaps = tops.map(n => Math.max(bottom, n))
    if (flex) gaps.push(bottom + tops[0])
    for (const option of choices) {
      option.gaps = option.text.split(/\s*→\s*/).map(s => px(s, 0, 120))
      if (option.gaps.length !== gaps.length) reject('予想する間隔の数を確認してください')
    }
    if (new Set(choices.map(o => o.gaps.join())).size !== choices.length) reject('予想する間隔が重複しています')
    expectOne(o => o.gaps.every((n, i) => n === gaps[i]))
    return { type: 'gaps', bottom, tops, flex }
  }
  reject('実演の種類と条件を確認してください')
}

function parseQuiz(exercise, fail) {
  const { options, correct, comparison } = exercise
  const reject = reason => fail(exercise.id + ': ' + reason)
  const lines = (options || '').split('\n').map(line => line.trim()).filter(Boolean)
  if (lines.length !== 4 || !/^[A-D]$/.test(correct || '')) reject('選択肢はA〜Dの4つ、正解は1文字で指定してください')
  const choices = lines.map((line, i) => {
    const match = /^- ([A-D])\.\s+(.+)$/.exec(line)
    if (!match || match[1] !== 'ABCD'[i]) reject('選択肢を「- A. 内容」の形式で順番に並べてください')
    const text = match[2].replace(/^`([^`]+)`$/, '$1').trim()
    if (!text) reject('選択肢が空です')
    return { key: match[1], text }
  })
  if (new Set(choices.map(c => c.text)).size !== 4) reject('選択肢が重複しています')
  const quiz = { choices, correct }
  if (comparison !== undefined) {
    if (/^(親子の幅|spanの幅|カード間隔|背景色|上下の相殺|親子の相殺|親子の距離|親の指定|ブロックとFlex)\s/.test(comparison)) {
      quiz.diagram = readDiagram(comparison, choices, correct, reject)
      return quiz
    }
    const before = previewStyle(comparison.replace(/^```css\n([\s\S]+)\n```$/, '$1'), reject)
    const keys = Object.keys(before)
    if (keys.length === 1 && before['justify-content']) quiz.kind = 'flex'
    else if (keys.length === 2 && before.margin && before.padding) quiz.kind = 'box'
    else reject('比較表示の初期値にmarginとpaddingの組、またはjustify-contentを指定してください')
    quiz.before = before
    const states = new Set()
    for (const choice of choices) {
      const change = previewStyle(choice.text, reject)
      if (Object.keys(change).some(key => !keys.includes(key))) reject('初期値と選択肢の種類が一致しません')
      choice.style = { ...before, ...change }
      const signature = JSON.stringify(choice.style)
      if (states.has(signature)) reject('変更後の表示が同じ選択肢があります')
      states.add(signature)
    }
  }
  return quiz
}

// Split only on top-level headings. Code fences and quoted examples may
// contain text that looks like another exercise.
function parseChapter(source, file, ids, renderer) {
  const fail = reason => { throw new Error(file + ': ' + reason) }
  const lines = source.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split('\n')
  const tokens = markdown.parse(lines.join('\n'), {})
  const sections = tokens.flatMap((token, i) =>
    token.type === 'heading_open' && token.level === 0 && ['h1', 'h2', 'h3'].includes(token.tag)
      ? [{ tag: token.tag, name: tokens[i + 1].content, start: token.map[0], end: token.map[1] }] : [])
  if (sections[0]?.tag !== 'h1' || !sections[0].name) fail('H1に章名が必要です')
  const title = displayTitle(sections[0].name)
  const exercises = []
  let current
  for (let i = 1; i < sections.length; i++) {
    const { tag, name, end } = sections[i]
    const body = lines.slice(end, sections[i + 1]?.start).join('\n').trim()
    if (tag === 'h2') {
      if (!/^EX-\d{6}$/.test(name)) fail('固定IDの形式を確認してください: ' + name)
      if (ids.has(name)) fail('固定IDが重複しています: ' + name)
      ids.add(name)
      const heading = body.replace(/<!--[\s\S]*?-->/g, '').trim()
      current = { id: name, title: heading || '問題 ' + (exercises.length + 1) }
      if (/^<!-- 理解度チェック -->$/m.test(body)) current.article = null
      exercises.push(current)
      continue
    }
    const field = fields.get(name)
    if (!current || tag !== 'h3' || !field) fail('見出しを確認してください: ' + name)
    if (Object.hasOwn(current, field)) fail(current.id + ': 節が重複しています: ' + name)
    if (field === 'reference' && current.article === null) {
      const links = markdown.parse(body, {}).flatMap(token => token.children ?? [])
        .filter(token => token.type === 'link_open')
      if (links.length !== 1) fail(current.id + ': 理解度チェックの参照先を1つ指定してください')
      current.article = localTarget(file, links[0].attrGet('href'))
    }
    current[field] = ['options', 'correct', 'comparison'].includes(field)
      ? body : renderer.render(body, { relativePath: file })
  }
  for (const exercise of exercises) {
    if (['options', 'correct', 'comparison'].some(key => Object.hasOwn(exercise, key))) {
      exercise.quiz = parseQuiz(exercise, fail)
      delete exercise.options
      delete exercise.correct
      delete exercise.comparison
    }
    for (const [name, field] of fields) {
      if (['question', 'answer', 'explanation', 'criteria', 'reference'].includes(field) && !exercise[field]) {
        fail(exercise.id + ': ' + name + ' がありません')
      }
    }
  }
  return { title, exercises }
}

// A reference alone never puts a practice problem on an article.
export function articleChecks(pages, manifest) {
  const checks = new Map()
  for (const { chapter, exercises } of pages.values()) {
    for (const item of exercises ?? []) {
      if (!Object.hasOwn(item, 'article')) continue
      const target = item.article
      const error = chapter.link + ' ' + item.id + ': 理解度チェックには'
      if (!item.quiz) throw new Error(error + '4択が必要です')
      if (!/^(01_導入|02_基礎|03_詳細)\/.+\.md$/.test(target) || !Object.hasOwn(manifest.files, target)) {
        throw new Error(error + '公開記事への参照が必要です')
      }
      if (!checks.has(target)) checks.set(target, [])
      const { article, reference, ...question } = item
      checks.get(target).push({ ...question, link: chapter.link + '#' + item.id.toLowerCase() })
    }
  }
  return checks
}

export function buildWorkbook(manifest, policy, base, read) {
  const pages = new Map()
  if (!policy || !Object.hasOwn(manifest.files, policy.entry)) return pages
  const ids = new Set()
  const renderer = studyRenderer(manifest, base)
  const chapters = []
  const subjects = Object.entries(policy.subjects).map(([dir, purpose]) => ({
    dir, purpose, name: displayTitle(dir.split('/').at(-1))
  }))
  const index = { subjects, chapters, home: '/' + policy.entry.replace(/\.md$/, '.html') }
  const titles = {}
  pages.set(policy.entry, { ...index, titles })
  for (const file of Object.keys(manifest.files).sort()) {
    const subject = subjects.find(item => item.dir === file.slice(0, file.lastIndexOf('/')))
    if (!subject || !file.endsWith('.md')) continue
    const { title, exercises } = parseChapter(read(file), file, ids, renderer)
    const chapter = { title, subject: subject.dir, link: '/' + file.replace(/\.md$/, '.html'), ids: exercises.map(e => e.id) }
    for (const item of exercises) titles[item.id] = item.title
    chapters.push(chapter)
    pages.set(file, { ...index, chapter, exercises })
  }
  return pages
}
