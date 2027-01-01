import { test } from 'node:test'
import assert from 'node:assert/strict'
import { freshReview, subjectRound, missingCards, grade, resetReview, summarize, reviewQueue, nextReviewTime } from '../.vitepress/theme/flashcard-review.mjs'
import { createStudy } from '../.vitepress/theme/flashcard-state.mjs'

const first = { id: 'CSS-001', dependsOn: [] }
const second = { id: 'CSS-002', dependsOn: ['CSS-001', 'HTML-001'] }
const groups = { CSS: ['CSS-001', 'CSS-002'], HTML: ['HTML-001'] }
const cards = [first, second]
const answer = (state, ok, now, ms = 600, revealed = false) =>
  grade(state, first.id, 'CSS', ok, { ms, revealed }, now)

test('direct 500 ms response delays review but revealing, leaving or taking longer does not', () => {
  for (const [ms, shown, fast] of [[500,false,true], [501,false,false], [100,true,false], [null,false,false]]) {
    const e = answer(freshReview(), true, 1, ms, shown)
    assert.equal(e.fast, fast)
    assert.equal(e.due, 1 + (fast ? 300000 : 60000))
  }
})

test('a miss returns after 20 seconds or two intervening answers; three cumulative successes rest a day', () => {
  const state = freshReview()
  const study = { history: {}, review: state, cards }
  let t = answer(state, true, 20000).due
  const miss = answer(state, false, t)
  assert.equal(miss.hits, 1)
  assert.equal(nextReviewTime(study), t + 20000)
  assert.deepEqual(reviewQueue(study, cards, t + 19999), [])
  state.answers += 2
  assert.deepEqual(reviewQueue(study, cards, t + 1000), [first.id])
  t = answer(state, true, t + 1000).due
  const third = answer(state, true, t, 20)
  assert.equal(third.hits, 3)
  assert.equal(third.due, t + 86400000)
  study.history[first.id] = true
  assert.deepEqual(reviewQueue(study, cards, third.due - 1), [])
  assert.deepEqual(reviewQueue(study, cards, third.due), [first.id])
  study.history['HTML-001'] = true
  assert.deepEqual(reviewQueue(study, cards, third.due), [first.id, second.id])
})

test('legacy mastery unlocks dependencies without inventing logs; subject reset keeps other subjects and exam records', () => {
  const state = freshReview()
  const history = { 'HTML-001': true, 'CSS-001': true, 'ITP-001': true }
  const study = { review: state, history }
  assert.deepEqual(reviewQueue(study, cards, 0), ['CSS-002'])
  resetReview(state, history, groups, 'HTML')
  assert.deepEqual(history, { 'CSS-001': true, 'ITP-001': true })
  assert.deepEqual(missingCards(second, history), ['HTML-001'])
  assert.equal(state.round, 1)
  assert.equal(subjectRound(state,'HTML'), 2)
  assert.equal(subjectRound(state,'CSS'), 1)
  resetReview(state, history, groups, '')
  assert.equal(state.round, 2)
  assert.equal(subjectRound(state,'HTML'), 3)
  assert.equal(subjectRound(state,'CSS'), 2)
  assert.deepEqual(history, { 'ITP-001': true })
})

test('a new subject round does not split the global round and undo excludes only its own answer', () => {
  const state = freshReview(), rows = []
  function add(item) { rows.push({ ...item, seq: rows.length + 1 }) }
  add(answer(state,true,0,500))
  add(answer(state,false,300000))
  add({ op: 'undo', target: 2 })
  add(resetReview(state,{},groups,'CSS'))
  add(answer(state,false,100000000))
  add(resetReview(state,{},groups,''))
  add(answer(state,true,200000000))
  assert.equal(summarize(rows,'CSS',1).fast, 1)
  assert.equal(summarize(rows,'CSS',2).rows.length, 1)
  assert.equal(summarize(rows,'',1).rows.length, 2)
  assert.equal(summarize(rows,'',2).rows.length, 1)
  assert.deepEqual(summarize(rows,'',0).counts[first.id], { known: 2, unknown: 1 })
})

test('set filters cannot bypass a locked card and opening a prerequisite adds the newly available question', () => {
  const study = createStudy(cards)
  study.review = freshReview()
  study.setStartQuestion(2)
  assert.deepEqual(study.order,[first.id])
  study.history['HTML-001'] = true
  study.history[first.id] = true
  study.refreshReview()
  assert.equal(study.current.id, second.id)
})
