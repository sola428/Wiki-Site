import { cardId } from './flashcard-categories.mjs'
export const countsKey = 'sw428.wiki.flashcards.counts.v1'
const valid = value => Number.isSafeInteger(value) && value >= 0
const cleanCounts = value => Object.fromEntries(Object.entries(value || {}).filter(([id, count]) =>
  cardId.test(id) && count && valid(count.known) && valid(count.unknown)
).map(([id, count]) => [id, { known: count.known, unknown: count.unknown }]))
export function loadCounts(getStorage) {
  try {
    const raw = getStorage().getItem(countsKey)
    if (!raw) return { counts: {}, error: false }
    const data = JSON.parse(raw)
    if (data?.version !== 1 || !data.cards || typeof data.cards !== 'object' || Array.isArray(data.cards)) throw new Error('Invalid counts')
    return { counts: cleanCounts(data.cards), error: false }
  } catch { return { counts: {}, error: true } }
}
export function saveCounts(getStorage, counts) {
  try { getStorage().setItem(countsKey, JSON.stringify({ version: 1, cards: cleanCounts(counts) })); return true }
  catch { return false }
}
export function recordRating(counts, id, known) {
  if (!cardId.test(id) || typeof known !== 'boolean') return counts
  const next = cleanCounts(counts), count = next[id] || { known: 0, unknown: 0 }
  const field = known ? 'known' : 'unknown'
  count[field] = Math.min(Number.MAX_SAFE_INTEGER, count[field] + 1)
  return { ...next, [id]: count }
}
export function resetCounts(counts, cards) {
  const removed = new Set(cards.map(card => card.id))
  return Object.fromEntries(Object.entries(cleanCounts(counts)).filter(([id]) => !removed.has(id)))
}
