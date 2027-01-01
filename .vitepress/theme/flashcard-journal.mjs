// IndexedDB keeps the complete event log out of the limited localStorage
// space used by legacy "覚えた" and the resettable counts table.
export const reviewSignal = 'sw428.wiki.flashcards.review.changed.v1'
function result(req) {
  return new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result)
    req.onerror = () => reject(req.error)
  })
}
function transact(db, body, readonly = false) {
  return new Promise((resolve, reject) => {
    const tx = db.transaction(['state', 'events'], readonly ? 'readonly' : 'readwrite')
    let value
    tx.oncomplete = () => resolve(value)
    tx.onabort = () => reject(tx.error || Error('conflict'))
    body(tx.objectStore('state'), tx.objectStore('events'), tx, v => { value = v })
  })
}
export async function openJournal(factory) {
  const req = factory.open('wiki.web.flashcard-reviews.v1', 1)
  req.onupgradeneeded = () => {
    req.result.createObjectStore('state')
    req.result.createObjectStore('events', { keyPath: 'seq' })
  }
  const db = await result(req)
  db.onversionchange = () => db.close()
  return {
    read: () => result(db.transaction('state').objectStore('state').get(1)),
    all: () => result(db.transaction('events').objectStore('events').getAll()),
    append(state, event) {
      // Refuse stale writes from a second tab instead of losing a review.
      return transact(db, (head, log, tx) => {
        const get = head.get(1)
        get.onsuccess = () => {
          if ((get.result?.version || 0) !== state.version - 1) return tx.abort()
          head.put(state, 1)
          log.add(event)
        }
      })
    },
    close: () => db.close()
  }
}
