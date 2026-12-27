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
  pages.set(policy.entry, index)
  for (const file of Object.keys(manifest.files).sort()) {
    const subject = subjects.find(item => item.dir === file.slice(0, file.lastIndexOf('/')))
    if (!subject || !file.endsWith('.md')) continue
    const { title, exercises } = parseChapter(read(file), file, ids, renderer)
    const chapter = { title, subject: subject.dir, link: '/' + file.replace(/\.md$/, '.html'), ids: exercises.map(e => e.id) }
    chapters.push(chapter)
    pages.set(file, { ...index, chapter, exercises })
  }
  return pages
}
