// Review decisions apply to Web制作 only. An older true flag is a completed
// prerequisite, not evidence of three dated answers.
const minute = 60000, day = 1440 * minute
const intervals = [minute, 5 * minute, 30 * minute, 180 * minute, day, 3 * day, 7 * day, 14 * day, 30 * day, 60 * day, 90 * day]
export const freshReview = () => ({ version: 0, round: 1, subjects: {}, cards: {}, answers: 0 })
export const subjectRound = (state, subject) => state.subjects[subject] || 1

export function missingCards(card, history) {
  return (card.dependsOn || []).filter(id => history[id] !== true)
}

export function readyAt(card, history, state) {
  const m = state.cards[card.id]
  if (missingCards(card, history).length) return Infinity
  if (!m) return history[card.id] === true ? Infinity : 0
  if (m.step < 0 && state.answers - m.n >= 2) return 0
  return m.due
}

export function grade(state, id, subject, ok, timing, now = Date.now()) {
  const prev = state.cards[id]
  const hits = (prev?.hits || 0) + Number(ok)
  const fast = ok && !timing.revealed && timing.ms != null && timing.ms >= 0 && timing.ms <= 500
  let step = ok ? Math.min(intervals.length - 1, (prev?.step ?? -1) + (fast ? 2 : 1)) : -1
  if (ok && hits === 3) step = 4
  const due = now + (ok ? intervals[step] : 20000)
  const event = { op: 'rate', at: now, id, subject, round: state.round, topic: subjectRound(state, subject),
    ok, fast, ms: timing.ms == null ? null : Math.round(timing.ms), revealed: timing.revealed, hits, due }
  state.cards[id] = { hits, step, due, n: ++state.answers }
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

// The study screen retains its original numbering, filters and set controls.
// Only the queue is limited to unlocked cards whose review time has arrived.
export function reviewQueue(study, cards, now = Date.now()) {
  const ready = [], fresh = []
  for (const c of cards) {
    if (readyAt(c, study.history, study.review) > now) continue
    if (study.review.cards[c.id]) ready.push(c.id)
    else fresh.push(c.id)
  }
  const due = id => study.review.cards[id].due
  return [...ready.sort((a, b) => due(a) - due(b)), ...fresh]
}

export function nextReviewTime(study) {
  let earliest = Infinity
  for (const card of study.cards) {
    const t = readyAt(card, study.history, study.review)
    if (t > 0 && t < earliest) earliest = t
  }
  return earliest
}
