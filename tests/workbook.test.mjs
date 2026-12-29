import { test } from 'node:test'
import { createRenderer } from 'vue'
import { useExerciseResults } from '../.vitepress/theme/use-exercise-results.mjs'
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
  assert.deepEqual(index.titles, { 'EX-000001': '幅を調整', 'EX-000003': '幅を調整' })
  assert.equal(pages.get(file).titles, undefined)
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

test('bulk ratings share stored results and only reset the selected questions', () => {
  const previous = globalThis.window
  const saved = new Map([[workbookKey, '{"EX-000003":"solved"}']])
  let writes = 0, history
  globalThis.window = {
    addEventListener() {}, removeEventListener() {},
    localStorage: {
      getItem: key => saved.get(key),
      setItem(key, value) { writes++; saved.set(key, value) }
    }
  }
  const renderer = createRenderer({ createComment: () => ({}), insert() {}, remove() {}, nextSibling() {} })
  const app = renderer.createApp({ setup() { history = useExerciseResults(); return () => null } })
  try {
    app.mount({})
    const ids = ['EX-000001', 'EX-000002']
    history.rateMany(ids, 'review')
    assert.equal(writes, 1)
    assert.equal(progress(ids, history.results.value).review, 2)
    history.rateMany(ids, 'solved')
    assert.equal(progress(ids, readResults(window.localStorage)).percent, 100)
    history.rateMany(ids, 'new')
    assert.equal(writes, 3)
    assert.deepEqual(readResults(window.localStorage), { 'EX-000003': 'solved' })
    assert.deepEqual(history.results.value, { 'EX-000003': 'solved' })
    window.localStorage.setItem = () => { throw Error('blocked') }
    history.rateMany(ids, 'review')
    assert.equal(progress(ids, history.results.value).review, 2)
    assert.ok(history.notice.value)
  } finally {
    app.unmount()
    if (previous === undefined) delete globalThis.window
    else globalThis.window = previous
  }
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

function illustratedQuiz(spec, answers, correct) {
  const options = answers.map((v, i) => '- ' + 'ABCD'[i] + '. ' + v).join('\n')
  return quizSource.replace(/### 比較表示[\s\S]*?### 解答例/,
    '### 比較表示\n' + spec + '\n### 選択肢\n' + options + '\n### 正解\n' + correct + '\n### 解答例')
}

test('nested widths apply max-width before resolving the child percentage', () => {
  const text = illustratedQuiz('親子の幅 480px 360px 50%', [
    '親 480px ／ 子 240px', '親 360px ／ 子 240px',
    '親 360px ／ 子 180px', '親 360px ／ 子 360px'
  ], 'C')
  const quiz = quizOf(text)
  assert.deepEqual(quiz.diagram, { type: 'nestedWidth', outer: 480, max: 360, percent: 50 })
  assert.deepEqual(quiz.choices.map(o => o.prediction), [[480, 240], [360, 240], [360, 180], [360, 360]])
  const uncapped = text.replace('360px 50%', '600px 50%').replace('正解\nC', '正解\nA')
  assert.equal(quizOf(uncapped).correct, 'A')
  assert.equal(quizOf(text.replace('50%', '100%').replace('正解\nC', '正解\nD')).correct, 'D')
  for (const invalid of [
    text.replace('正解\nC', '正解\nB'), text.replace('480px', '601px'), text.replace('360px', '0px'),
    text.replace('50%', '101%'), text.replace('50%', '50px'), text.replace('50%', '0%'),
    text.replace('360px 50%', '361px 50%'), text.replace('子 180px', '子 481px'),
    text.replace('子 360px', '子  240px'), text.replace('親 480px', '親 480px; color: red')
  ]) assert.throws(() => quizOf(invalid), /EX-000003/)
})

test('span width predictions follow the choice text, independent of option order', () => {
  const choices = ['両方とも160pxになる', 'inline-block だけが160pxになる',
    'inline だけが160pxになる', '両方とも文字の幅のまま']
  const text = illustratedQuiz('spanの幅 260px 160px', choices, 'B')
  const quiz = quizOf(text)
  assert.deepEqual(quiz.diagram, { type: 'spanWidth', outer: 260, width: 160 })
  assert.deepEqual(quiz.choices.map(o => o.prediction), [[true, true], [false, true], [true, false], [false, false]])
  const reordered = illustratedQuiz('spanの幅 260px 160px', [...choices].reverse(), 'C')
  assert.deepEqual(quizOf(reordered).choices[2].prediction, [false, true])
  for (const invalid of [
    text.replace('正解\nB', '正解\nC'), text.replace('260px', '601px'),
    text.replaceAll('160px', '261px'), text.replaceAll('160px', '79px'),
    text.replace('160pxになる', '170pxになる'), text.replace('inline-block', 'block'),
    text.replace('260px 160px', '260px 160px auto')
  ]) assert.throws(() => quizOf(invalid), /EX-000003/)
})

test('parent padding predictions keep both reference points and validate the answer', () => {
  const text = illustratedQuiz('親子の距離 10px 30px 20px', [
    '親から 20px ／ 前から 30px', '親から 50px ／ 前から 60px',
    '親から 30px ／ 前から 40px', '親から 50px ／ 前から 50px'
  ], 'B')
  const quiz = quizOf(text)
  assert.deepEqual(quiz.diagram, { type: 'parentEdges', parent: 10, child: 30, padding: 20 })
  assert.deepEqual(quiz.choices.map(c => c.prediction.outside), [10, 10, 10, 0])
  assert.deepEqual(quiz.choices.map(c => c.prediction.inside), [20, 50, 30, 50])
  for (const invalid of ['10px 30px 0px', '10px 30px 41px', '10px 20px 20px']) {
    assert.throws(() => quizOf(text.replace('10px 30px 20px', invalid)))
  }
  assert.throws(() => quizOf(text.replace('前から 30px', '前から 5px')))
})

test('parent edge choices use independent, restricted numeric changes', () => {
  const text = illustratedQuiz('親の指定 20px 40px 62px', [
    'padding-top: 2px;', 'border-bottom: 2px solid #f2ed20;',
    'border-top: 2px solid #f2ed20;', 'margin-top: 22px;'
  ], 'C')
  const quiz = quizOf(text)
  assert.deepEqual(quiz.diagram, { type: 'parentEdges', parent: 20, child: 40, target: 62 })
  assert.deepEqual(quiz.choices.map(c => c.change), [{ padding: 2 }, { bottom: 2 }, { top: 2 }, { margin: 22 }])
  for (const invalid of ['border-left: 2px solid #f2ed20;', 'border-top: 9px solid #f2ed20;',
    'border-top: 2px solid #f2ed20; color: red;', 'padding-top: 3px;']) {
    assert.throws(() => quizOf(text.replace('border-top: 2px solid #f2ed20;', invalid)))
  }
  assert.throws(() => quizOf(text.replace('62px', '63px')))
})

test('card and background diagrams keep each text choice paired with its visual', () => {
  const cards = illustratedQuiz('カード間隔 30px', [
    '左のカードの右側に padding を30px', '右のカードの右側に margin を30px',
    '右のカードの左側に padding を30px', '左のカードの右側に margin を30px'
  ], 'D')
  const quiz = quizOf(cards)
  assert.equal(quiz.diagram.type, 'cards')
  assert.deepEqual(quiz.choices.map(o => [o.card, o.edge]), [
    [0, 'paddingRight'], [1, 'marginRight'], [1, 'paddingLeft'], [0, 'marginRight']
  ])
  assert.throws(() => quizOf(cards.replace('padding', 'width')), /カード/)
  const paint = illustratedQuiz('背景色 20px 30px 内 外 両方 なし', ['内側', '外側', '両方', 'なし'], 'A')
  assert.equal(quizOf(paint).choices[2].area, '両方')
  assert.throws(() => quizOf(paint.replace('内 外', '外 内')), /正解/)
  assert.throws(() => quizOf(paint.replace('30px', '70px')), /範囲/)
})
test('gap diagrams validate units, steps and the unique prediction against both layout rules', () => {
  const flex = illustratedQuiz('ブロックとFlex 20px 30px', ['30px → 30px', '50px → 50px', '50px → 30px', '30px → 50px'], 'D')
  assert.equal(quizOf(flex).diagram.flex, true)
  assert.deepEqual(quizOf(flex).choices[3].gaps, [30, 50])
  const basic = illustratedQuiz('上下の相殺 35px 10px 25px 50px',
    ['45px → 60px → 85px','35px → 35px → 50px','10px → 25px → 50px','35px → 35px → 35px'], 'B')
  assert.deepEqual(quizOf(basic).diagram.tops,[10,25,50])
  for (const broken of [flex.replace('20px','21px'), basic.replace('85px','121px'),
    basic.replace('10px','0px; color: red'), basic.replace('60px → ',''), flex.replace('20px','-1px')]) {
    assert.throws(() => quizOf(broken), /EX-000003/)
  }
})

test('parent diagrams distinguish distances from the child declaration', () => {
  const gaps = illustratedQuiz('親子の相殺 10px 30px 内外', [
    '外側 10px ／ 内側 30px', '外側 30px ／ 内側 0px', '外側 40px ／ 内側 0px', '外側 0px ／ 内側 30px'
  ], 'B')
  const values = illustratedQuiz('親子の相殺 50px 20px 指定値', [
    '子 50px ／ 外側 50px', '子 20px ／ 外側 70px', '子 20px ／ 外側 20px', '子 20px ／ 外側 50px'
  ], 'D')
  assert.deepEqual(quizOf(gaps).diagram, { type: 'parent', parent: 10, child: 30, specified: false })
  assert.deepEqual(quizOf(gaps).choices[0].prediction, { child: 30, outside: 10, inside: 30 })
  assert.deepEqual(quizOf(values).choices[3].prediction, { child: 20, outside: 50, inside: 0 })
  for (const broken of [gaps.replace('10px 30px', '35px 30px'), gaps.replace('内側 30px', '子 30px'),
    gaps.replace('40px', '121px'), values.replace('50px 20px', '50px 50px'),
    values.replace('70px', ' 50px'), values.replace('指定値', '距離')]) {
    assert.throws(() => quizOf(broken), /EX-000003/)
  }
})
