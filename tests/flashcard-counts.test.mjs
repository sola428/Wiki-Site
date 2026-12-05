import { test } from 'node:test'
import assert from 'node:assert/strict'
import { countsKey, loadCounts, saveCounts, recordRating, resetCounts } from '../.vitepress/theme/flashcard-counts.mjs'
import { startQuestionOptions } from '../.vitepress/theme/flashcard-settings.mjs'

test('start choices advance by ten without offering a missing question', () => {
  assert.deepEqual(startQuestionOptions(0), [])
  assert.deepEqual(startQuestionOptions(10), [1])
  assert.deepEqual(startQuestionOptions(11), [1, 11])
  assert.deepEqual(startQuestionOptions(100), [1,11,21,31,41,51,61,71,81,91])
})
test('rating counts persist separately and reset only the selected card IDs', () => {
  const data = new Map(), storage = { getItem: key => data.get(key), setItem: (key,value) => data.set(key,value) }
  let counts = recordRating({}, 'ITP-001', true)
  counts = recordRating(counts, 'ITP-001', false)
  counts = recordRating(counts, 'ITP-001', false)
  counts = recordRating(counts, 'HTML-001', true)
  assert(saveCounts(() => storage, counts))
  assert.deepEqual(loadCounts(() => storage), { counts, error:false })
  assert.deepEqual(counts['ITP-001'], {known:1,unknown:2})
  assert.deepEqual(resetCounts(counts, [{id:'ITP-001'}]), {'HTML-001':{known:1,unknown:0}})
  assert.deepEqual(counts['ITP-001'], {known:1,unknown:2})
  data.set(countsKey, JSON.stringify({version:1,cards:{'ITP-001':{known:-1,unknown:2},'ITP-002':{known:0,unknown:3}, bad:{known:1,unknown:2}}}))
  assert.deepEqual(loadCounts(() => storage).counts, {'ITP-002':{known:0,unknown:3}})
  data.set(countsKey,'broken')
  assert.equal(loadCounts(() => storage).error,true)
  assert.equal(saveCounts(() => {throw Error('blocked')},counts),false)
  assert.equal(loadCounts(() => {throw Error('blocked')}).error,true)
})
