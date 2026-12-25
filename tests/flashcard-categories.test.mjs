import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parseDeck, buildDecks } from '../.vitepress/flashcards.mjs'
import { defaultSelection, listPurposes, listTechnologies, listLevels, selectCards } from '../.vitepress/theme/flashcard-categories.mjs'
import { createStudy, saveHistory, loadHistory, storageKey } from '../.vitepress/theme/flashcard-state.mjs'

const card = (id, extra = '') => '\n## ' + id + '\n\n### 問題\n問題\n\n### 答え\n答え\n' + extra
const deck = (path, technology, cards, purposes = 'Web制作') => parseDeck('# ' + technology + '単語帳\n\n用途：' + purposes + '\n技術分野：' + technology + '\n' + cards, path)
const docs = [
  deck('08_暗記/02_HTML.md', 'HTML', ''),
  deck('08_暗記/04_JavaScript.md', 'JavaScript', card('JS-001', '\n### チャンクレベル\n1\n### 用途\nWeb制作, アプリ開発\n') + card('JS-002')),
  deck('08_暗記/05_jQuery.md', 'jQuery', card('JQ-001', '\n### チャンクレベル\n21\n### 下位チャンク\nJS-001\n')),
  deck('08_暗記/07_TypeScript.md', 'TypeScript', card('TS-001', '\n### チャンクレベル\n1\n'), 'アプリ開発')
]

test('classification metadata is optional, parsed outside fences and separate from card bodies', () => {
  const old = parseDeck('# JavaScript単語帳\n\n~~~text\n用途：ignore\n技術分野：ignore\n~~~\n' + card('JS-001'), '08_暗記/04_JavaScript.md')
  assert.deepEqual(old.purposes, ['Web制作'])
  assert.equal(old.technology, 'JavaScript')
  assert.deepEqual(old.cards[0].purposes, ['Web制作'])
  assert.equal(old.cards[0].answer, '答え')
  const both = deck('08_暗記/other.md', '新分野', card('NEW2-001'), 'Web制作、独自用途')
  assert.deepEqual(both.purposes, ['Web制作', '独自用途'])
  assert.deepEqual(both.cards[0].purposes, both.purposes)
  assert.ok(listPurposes([both]).includes('独自用途'))
  assert.deepEqual(listTechnologies([both], '独自用途'), ['新分野'])
})

test('empty and duplicate classification or card-purpose metadata is rejected', () => {
  for (const meta of ['用途：\n', '技術分野：\n', '用途：Web制作\n用途：アプリ開発\n', '用途：Web制作,Web制作\n', '用途：Web制作,\n', '技術分野：JS\n技術分野：JS\n']) {
    assert.throws(() => parseDeck('# JS\n\n' + meta + card('JS-001'), '08_暗記/test.md'))
  }
  for (const value of ['', 'Web制作,Web制作', 'Web制作,']) assert.throws(() => deck('08_暗記/test.md', 'JS', card('JS-001', '\n### 用途\n' + value)))
})

test('one card is reused across purposes while JavaScript and jQuery syntax remain separate', () => {
  assert.deepEqual(listPurposes(docs), ['Web制作', 'アプリ開発', '資格勉強'])
  assert.deepEqual(listTechnologies(docs, 'Web制作'), ['HTML', 'JavaScript', 'jQuery'])
  assert.deepEqual(listTechnologies(docs, 'アプリ開発'), ['JavaScript', 'TypeScript'])
  const web = selectCards(docs, { purpose: 'Web制作', technology: 'JavaScript' })
  const app = selectCards(docs, { purpose: 'アプリ開発', technology: 'JavaScript' })
  assert.deepEqual(web.map(c => c.id), ['JS-001', 'JS-002'])
  assert.deepEqual(app.map(c => c.id), ['JS-001'])
  assert.equal(app[0], web[0])
  assert.deepEqual(selectCards(docs, { purpose: 'Web制作', technology: 'jQuery' }).map(c => c.id), ['JQ-001'])
})

test('all, explicit and unset levels are selectable without an upper level cap or learning locks', () => {
  assert.deepEqual(listLevels(docs, 'Web制作', 'JavaScript'), [1, null])
  assert.deepEqual(selectCards(docs, { purpose: 'Web制作', technology: 'JavaScript', level: 'unset' }).map(c => c.id), ['JS-002'])
  assert.deepEqual(selectCards(docs, { purpose: 'Web制作', technology: 'JavaScript', level: '1' }).map(c => c.id), ['JS-001'])
  assert.deepEqual(listLevels(docs, 'Web制作', 'jQuery'), [21])
  const high = createStudy(selectCards(docs, { purpose: 'Web制作', technology: 'jQuery', level: '21' }))
  assert.equal(high.current.id, 'JQ-001')
})

test('legacy routes choose their technology and empty purposes or technologies remain usable', () => {
  assert.deepEqual(defaultSelection(docs, '08_暗記/05_jQuery.md'), { purpose: 'Web制作', technology: 'jQuery', level: 'all' })
  assert.deepEqual(defaultSelection(docs, '08_暗記/02_HTML.md'), { purpose: 'Web制作', technology: 'HTML', level: 'all' })
  assert.deepEqual(selectCards(docs, defaultSelection(docs, '08_暗記/02_HTML.md')), [])
  assert.deepEqual(listLevels(docs, 'Web制作', 'HTML'), [])
  assert.deepEqual(listPurposes([docs[0]]), ['Web制作', 'アプリ開発', '資格勉強'])
  assert.deepEqual(listTechnologies([docs[0]], 'アプリ開発'), [])
  assert.deepEqual(selectCards([docs[0]], { purpose: 'アプリ開発', technology: '' }), [])
})

test('switching scope preserves history; resetting a subset affects shared IDs only', () => {
  const study = createStudy(selectCards(docs, { purpose: 'Web制作', technology: 'JavaScript' }), { 'JS-001': true, 'JS-002': false, 'JQ-001': true, 'TS-001': true })
  study.revealed = true
  study.setCards(selectCards(docs, { purpose: 'アプリ開発', technology: 'JavaScript', level: '1' }))
  assert.equal(study.revealed, false)
  assert.equal(study.knownCount, 1)
  assert.equal(study.percent, 100)
  assert.equal(study.history['JS-002'], false)
  study.reset()
  assert.deepEqual(study.history, { 'JS-002': false, 'JQ-001': true, 'TS-001': true })
  study.setCards(selectCards(docs, { purpose: 'Web制作', technology: 'JavaScript' }))
  assert.equal(study.history['JS-001'], undefined)
  const data = new Map()
  const storage = { getItem: key => data.get(key), setItem: (key, value) => data.set(key, value) }
  assert.equal(storageKey, 'sw428.wiki.flashcards.v1')
  assert.equal(saveHistory(() => storage, study.history), true)
  assert.deepEqual(loadHistory(() => storage).history, study.history)
  assert.equal(JSON.parse(data.get(storageKey)).version, 1)
})

test('published dependencies can cross purposes and technologies without duplicating source cards', () => {
  const source = [
    { path: '08_暗記/04_JavaScript.md', source: '# JS\n\n用途：Web制作\n技術分野：JavaScript\n' + card('JS-001', '\n### チャンクレベル\n1\n') },
    { path: '08_暗記/07_TypeScript.md', source: '# TS\n\n用途：アプリ開発\n技術分野：TypeScript\n' + card('TS-001', '\n### チャンクレベル\n21\n### 下位チャンク\nJS-001\n') }
  ]
  const result = buildDecks(source, { files: Object.fromEntries(source.map(d => [d.path, {}])) })
  assert.deepEqual(result[1].cards[0].dependsOn, ['JS-001'])
  assert.deepEqual(result[1].cards[0].purposes, ['アプリ開発'])
  assert.deepEqual(result.map(d => d.cards.length), [1, 1])
  assert.equal(selectCards(result, { purpose: 'アプリ開発', technology: 'TypeScript', level: '21' })[0].id, 'TS-001')
})


test('practice metadata is independent of chunk levels and never changes question or answer text', () => {
  const source = deck('08_暗記/test.md', 'CSS', card('CSS-001', '\n### 学習区分\n即答する知識\n### チャンクレベル\n1\n') + card('CSS-002', '\n### 学習区分\n挙動を予測する知識\n### チャンクレベル\n1\n') + card('CSS-003'))
  assert.deepEqual(source.cards.map(c => c.practice), ['recall', 'predict', null])
  assert.deepEqual(source.cards.map(c => [c.question,c.answer]), [['問題','答え'],['問題','答え'],['問題','答え']])
  for (const value of ['', 'その他', '即答する知識,挙動を予測する知識']) assert.throws(() => deck('08_暗記/test.md', 'CSS', card('CSS-001','\n### 学習区分\n'+value+'\n')), /学習区分/)
  assert.throws(() => deck('08_暗記/test.md','CSS',card('CSS-001','\n### 学習区分\n即答する知識\n### 学習区分\n挙動を予測する知識\n')), /重複/)
  const rendered = buildDecks([{path: source.path, source: '# CSS単語帳\n'+card('CSS-001','\n### 学習区分\n即答する知識\n')}], {files:{[source.path]:{}}})
  assert.equal(rendered[0].cards[0].practice, 'recall')
})

test('practice filters retain unclassified cards, intersect levels and preserve shared history', () => {
  const items = [{technology:'CSS',purposes:['Web制作'],cards:[
    {id:'CSS-001',level:4,practice:'recall'}, {id:'CSS-002',level:1,practice:'predict'}, {id:'CSS-003',level:null}
  ]}]
  const base = {purpose:'Web制作',technology:'CSS'}
  assert.deepEqual(selectCards(items,base).map(c=>c.id), ['CSS-001','CSS-002','CSS-003'])
  assert.deepEqual(selectCards(items,{...base,practice:'recall'}).map(c=>c.id), ['CSS-001'])
  assert.deepEqual(selectCards(items,{...base,practice:'predict',level:'1'}).map(c=>c.id), ['CSS-002'])
  assert.deepEqual(selectCards(items,{...base,practice:'predict',level:'4'}), [])
  assert.deepEqual(selectCards(items,{...base,practice:'unset'}).map(c=>c.id), ['CSS-003'])
  const study = createStudy(selectCards(items,base), {'CSS-001':true,'CSS-002':true,'CSS-003':false})
  study.setCards(selectCards(items,{...base,practice:'recall'}))
  study.reset()
  assert.deepEqual(study.history, {'CSS-002':true,'CSS-003':false})
  study.setCards(selectCards(items,{...base,practice:'predict'}))
  assert.equal(study.knownCount,1)
})


test('qualification study unifies legacy purpose labels without changing cards or IDs', () => {
  const items = [
    deck('08_暗記/資格試験/01_ITパスポート.md', 'ITパスポート', card('ITP-001'), '資格試験'),
    deck('08_暗記/資格試験/02_基本情報.md', '基本情報', '', '資格勉強'),
    deck('08_暗記/mixed.md', '共通知識', card('COMMON-001', '\n### 用途\n資格試験,資格勉強\n'), '資格試験,資格勉強')
  ]
  assert.deepEqual(listPurposes(items), ['Web制作', 'アプリ開発', '資格勉強'])
  assert.deepEqual(listPurposes(items, false), ['資格勉強'])
  for (const purpose of ['資格試験', '資格勉強']) {
    assert.deepEqual(listTechnologies(items, purpose), ['ITパスポート', '基本情報', '共通知識'])
    assert.equal(selectCards(items, {purpose, technology:'ITパスポート'})[0], items[0].cards[0])
    assert.equal(selectCards(items, {purpose, technology:'共通知識'})[0], items[2].cards[0])
  }
  assert.equal(defaultSelection(items, items[0].path).purpose, '資格勉強')
  assert.deepEqual(items[0].cards[0].purposes, ['資格試験'])
})
