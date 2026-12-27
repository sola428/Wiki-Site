import { test } from 'node:test'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { articleChecks, buildWorkbook } from '../.vitepress/workbook.mjs'
import { isCheckableArticle, understandingStorageKey } from '../.vitepress/theme/article-understanding.mjs'
import { storageKey } from '../.vitepress/theme/flashcard-state.mjs'
import { progress, readResults, workbookKey } from '../.vitepress/theme/workbook-state.mjs'

const entry = '09_問題集/01_問題集.md'
const subject = '09_問題集/01_HTML・CSS'
const file = subject + '/05_ボックスとdisplay.md'
const policy = { entry, subjects: { [subject]: 'Web制作' } }
const article = '01_導入/余白.md'
const sample = `# ボックスとdisplay
## EX-000001
<!-- 種類: 修正問題 / 難易度: 未指定 -->
幅を調整
### 問題
はみ出しを修正する。
### 初期コード
~~~css
## EX-000002
.box { width: 100%; }
~~~
### ヒント
箱の内側を確認。
### 解答例
<em>border-box</em>
### 解説
![図](../../img/box.svg)
### 正解の判断基準
幅に余白を含む。
### 参照
[余白](../../01_導入/余白.md#padding)・[非公開](../../private/topic.md)`
const build = (docs = {}) => buildWorkbook({
  files: Object.fromEntries([entry, article, 'img/box.svg', ...Object.keys(docs)].map(key => [key, true]))
}, policy, '/wiki/', path => docs[path])

test('workbook entry works without chapters and stays separate from understanding', () => {
  assert.deepEqual(build().get(entry).chapters, [])
  assert.equal(isCheckableArticle(entry), false)
  assert.equal(isCheckableArticle(encodeURI(file)), false)
  assert.equal(isCheckableArticle(article), true)
})
test('workbook parses sections, ignores fenced headings, keeps titles and resolves public references', () => {
  const pages = build({ [file]: sample, [subject + '/11_Grid.md']: sample.replace('EX-000001','EX-000003') })
  const index = pages.get(entry)
  assert.deepEqual(index.chapters.map(ch => ch.ids), [['EX-000001'], ['EX-000003']])
  assert.equal(index.subjects[0].name, 'HTML・CSS')
  assert.equal(index.exercises, undefined)
  const [question] = pages.get(file).exercises
  assert.equal(question.title, '幅を調整')
  assert.match(question.initial, /## EX-000002/)
  assert.match(question.hint, /内側/)
  assert.match(question.answer, /&lt;em&gt;/)
  assert.match(question.explanation, /src="\/wiki\/img\/box.svg"/)
  assert.ok(question.reference.includes(encodeURI('/wiki/01_導入/余白.html#padding')))
  assert.match(question.reference, /unavailable/)
  assert.doesNotMatch(question.reference, /private/)
})
test('invalid exercise files fail with the chapter and the offending field or ID', () => {
  assert.throws(() => build({ [file]: sample.replace('EX-000001', 'CSS-001') }), /固定ID/)
  assert.throws(() => build({ [file]: sample, [subject + '/11_Grid.md']: sample }), /重複.*EX-000001/)
  assert.throws(() => build({ [file]: sample.replace('### 解説', '### 問題') }), /節が重複/)
  assert.throws(() => build({ [file]: sample.replace('幅に余白を含む。', '') }), /EX-000001.*正解の判断基準/)
})
test('exercise status is keyed by fixed ID independently of chapters, flashcards and bookmarks', () => {
  assert.notEqual(workbookKey, storageKey)
  assert.notEqual(workbookKey, understandingStorageKey)
  const data = { 'EX-000001': 'solved', 'EX-000002': 'review', 'EX-000003': true, 'CSS-123': 'review' }
  const results = readResults({ getItem(key) { assert.equal(key, workbookKey); return JSON.stringify(data) } })
  assert.deepEqual(results, { 'EX-000001': 'solved', 'EX-000002': 'review' })
  assert.deepEqual(progress(['EX-000002','EX-000003','EX-000001'], results), { solved: 1, review: 1, fresh: 1, percent: 33 })
  assert.equal(progress([], results).percent, 0)
  assert.throws(() => readResults({ getItem() { return 'invalid' } }))
})

const quizSource = readFileSync(new URL('fixtures/choice-exercise.md', import.meta.url), 'utf8')
const quizOf = text => build({ [file]: text }).get(file).exercises[0].quiz
test('four choices preview only the selected change and coexist with written questions', () => {
  const chapter = build({ [file]: quizSource + '\n' + sample.slice(sample.indexOf('## EX-')) }).get(file)
  assert.equal(chapter.exercises[1].quiz, undefined)
  const { kind, choices, before, correct } = chapter.exercises[0].quiz
  assert.equal(kind, 'box')
  assert.equal(correct, 'B')
  assert.deepEqual(choices.map(option => option.key), ['A', 'B', 'C', 'D'])
  assert.deepEqual(choices[0].style, { margin: '24px', padding: '8px' })
  assert.deepEqual(choices[1].style, { margin: '8px', padding: '24px' })
  assert.deepEqual(before, { margin: '8px', padding: '8px' })
})
test('choices can be plain text or a Flex comparison', () => {
  const quiz = quizSource.replace(/### 比較表示[\s\S]*?### 正解/, '### 選択肢\n- A. 左\n- B. 中央\n- C. 右\n- D. 均等\n\n### 正解')
  assert.equal(quizOf(quiz).kind, undefined)
  assert.equal(quizOf(quiz).choices[1].text, '中央')
  const flex = quiz.replace('### 選択肢', '### 比較表示\njustify-content: flex-start;\n\n### 選択肢')
    .replace('. 左', '. justify-content: flex-start;').replace('. 中央', '. justify-content: center;')
    .replace('. 右', '. justify-content: flex-end;').replace('. 均等', '. justify-content: space-between;')
  assert.equal(quizOf(flex).kind, 'flex')
  assert.equal(quizOf(flex).choices[1].style['justify-content'], 'center')
})
test('reject invalid choices, ambiguous answers and unapproved preview styles', () => {
  for (const change of [
    quizSource.replace('- D.', '- B.'), quizSource.replace(/- C\..*/, ''),
    quizSource.replace('### 正解\n\nB', '### 正解\n\nE'),
    quizSource.replace('margin: 24px;', 'padding: 24px;'),
    quizSource.replace('margin: 24px;', 'padding: 42px;'),
    quizSource.replace('margin: 24px;', 'background: url(./a.png);'),
    quizSource.replace('margin: 24px;', 'justify-content: center;')
  ]) assert.throws(() => quizOf(change), /EX-000003/)
})

const tagged = quizSource.replace('## EX-000003', '## EX-000003\n\n<!-- 理解度チェック -->')
  .replace(/### 参照[\s\S]*$/, '### 参照\n[余白](../../01_導入/余白.md#padding)')
const sectionIndex = (source, extra = {}) => articleChecks(build({ [file]: source }), {
  files: { [article]: true, ...extra }
})

test('only opted-in quizzes appear, on the exact article with the same ID, demo, SVG and workbook link', () => {
  const illustrated = tagged.replace('### 解説', '### 解説\n![図](../../img/box.svg)\n')
  const next = tagged.replace('EX-000003', 'EX-000004')
  const joined = illustrated + '\n' + next.slice(next.indexOf('## EX-')) + '\n' + sample.slice(sample.indexOf('## EX-'))
  const checks = sectionIndex(joined)
  assert.equal(checks.size, 1)
  const questions = checks.get(article)
  assert.deepEqual(questions.map(q => q.id), ['EX-000003', 'EX-000004'])
  assert.equal(questions[0].quiz.kind, 'box')
  assert.equal(questions[0].link, '/' + file.replace('.md', '.html#ex-000003'))
  assert.match(questions[0].explanation, /src="\/wiki\/img\/box.svg"/)
  assert.equal(checks.has('02_基礎/余白.md'), false)
  assert.equal(sectionIndex(quizSource).size, 0)
  assert.equal(sectionIndex(sample).size, 0)
})

test('section checks require a four-choice question and a single published learning article', () => {
  for (const ref of ['04_参照/辞書.md', '08_暗記/カード.md', file, 'https://example.com/test.md']) {
    assert.throws(() => sectionIndex(tagged.replace('../../01_導入/余白.md', ref.startsWith('https') ? ref : '../../' + ref),
      { [ref]: true }), /EX-000003.*公開記事/)
  }
  assert.throws(() => sectionIndex(tagged.replace('余白.md', 'ない.md')), /公開記事/)
  assert.throws(() => sectionIndex(tagged + ' [別の節](../../01_導入/余白.md)'), /参照先を1つ/)
  assert.throws(() => sectionIndex(sample.replace('## EX-000001', '## EX-000001\n<!-- 理解度チェック -->')
    .replace(/・\[非公開\].*$/, '')), /EX-000001.*4択/)
})
