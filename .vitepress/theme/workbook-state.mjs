export const workbookKey = 'wiki-exercises-v1'
export const statusLabels = { new: '未挑戦', review: '要復習', solved: '解けた' }

export function readResults(storage) {
  const data = JSON.parse(storage.getItem(workbookKey) ?? '{}')
  if (!data || typeof data !== 'object' || Array.isArray(data)) throw new Error('Invalid exercise history')
  return Object.fromEntries(Object.entries(data).filter(([id, value]) =>
    /^EX-\d{6}$/.test(id) && (value === 'review' || value === 'solved')))
}

export function progress(ids, results) {
  const solved = ids.filter(id => results[id] === 'solved').length
  const review = ids.filter(id => results[id] === 'review').length
  return { solved, review, fresh: ids.length - solved - review,
    percent: ids.length ? Math.round(solved / ids.length * 100) : 0 }
}
