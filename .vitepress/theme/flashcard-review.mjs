export const freshReview = () => ({ version: 0, round: 1, subjects: {}, cards: {}, answers: 0 })
export const subjectRound = (state, subject) => state.subjects[subject] || 1

export function missingCards(card, history) {
  return (card.dependsOn || []).filter(id => history[id] !== true)
}

export function grade(state, id, subject, ok, timing, now = Date.now()) {
  const prev = state.cards[id]
  const hits = (prev?.hits || 0) + Number(ok)
  const fast = ok && !timing.revealed && timing.ms != null && timing.ms >= 0 && timing.ms <= 500
  const event = { op: 'rate', at: now, id, subject, round: state.round, topic: subjectRound(state, subject),
    ok, fast, ms: timing.ms == null ? null : Math.round(timing.ms), revealed: timing.revealed, hits }
  state.cards[id] = { hits, n: ++state.answers }
  return event
}

export function resetReview(state, history, groups, subject, now = Date.now()) {
  const names = subject ? [subject] : Object.keys(groups)
  const event = { op: 'reset', at: now, round: state.round, subject,
    topics: Object.fromEntries(names.map(name => [name, subjectRound(state, name)])) }
  for (const name of names) {
    state.subjects[name] = event.topics[name] + 1
    for (const id of groups[name]) {
      delete state.cards[id]
      delete history[id]
    }
  }
  if (!subject) state.round++
  return event
}

export function summarize(events, subject, round) {
  const undone = new Set(events.filter(e => e.op === 'undo').map(e => e.target))
  const rows = events.filter(e => e.op === 'rate' && !undone.has(e.seq) &&
    (!subject || e.subject === subject) && (!round || (subject ? e.topic : e.round) === round))
  const counts = {}
  const days = new Set()
  let fast = 0, known = 0
  for (const e of rows) {
    const row = counts[e.id] ||= { known: 0, unknown: 0 }
    row[e.ok ? 'known' : 'unknown']++
    if (e.fast) fast++
    if (e.ok) known++
    days.add(new Date(e.at).toDateString())
  }
  return { rows: rows.reverse(), counts, days: days.size, known, fast }
}

// Each pass contains only unlocked cards with the fewest successes.
// Derive it from saved totals so a reload or undo resumes the same pass.
export function reviewQueue(study, cards) {
  const passes = [[], [], []]
  for (const card of cards) {
    if (study.history[card.id] === true || missingCards(card, study.history).length) continue
    const hits = study.review.cards[card.id]?.hits ?? 0
    passes[hits]?.push(card.id)
  }
  return passes.find(pass => pass.length) || []
}
