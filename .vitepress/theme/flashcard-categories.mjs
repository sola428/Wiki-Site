export const cardId = /^[A-Z][A-Z0-9]*-\d{3,}$/
export const practiceTypes = Object.freeze({ recall: '即答する知識', predict: '挙動を予測する知識' })
const unique = values => [...new Set(values)]
const technologyOf = deck => deck.technology || deck.title.replace(/単語帳$/, '') || deck.title
const normalizePurpose = purpose => purpose === '資格試験' ? '資格勉強' : purpose
const purposesOf = deck => unique((deck.purposes?.length ? deck.purposes : ['Web制作']).map(normalizePurpose))
const cardPurposes = (card, deck) => card.purposes?.length ? unique(card.purposes.map(normalizePurpose)) : purposesOf(deck)

export function listPurposes(decks, includeDefaults = true) {
  return unique([...(includeDefaults ? ['Web制作', 'アプリ開発', '資格勉強'] : []), ...decks.flatMap(deck => [...purposesOf(deck), ...deck.cards.flatMap(card => cardPurposes(card, deck))])])
}

export function listTechnologies(decks, purpose) {
  purpose = normalizePurpose(purpose)
  return unique(decks.filter(deck => purposesOf(deck).includes(purpose) || deck.cards.some(card => cardPurposes(card, deck).includes(purpose))).map(technologyOf))
}

export function selectCards(decks, { purpose, technology, level = 'all', practice = 'all' }) {
  purpose = normalizePurpose(purpose)
  const seen = new Set(), result = []
  for (const deck of decks) {
    if (technologyOf(deck) !== technology) continue
    for (const card of deck.cards) {
      if (!cardPurposes(card, deck).includes(purpose) || seen.has(card.id)) continue
      if (practice === 'unset' ? card.practice != null : practice !== 'all' && card.practice !== practice) continue
      if (level === 'unset' ? card.level != null : level !== 'all' && String(card.level) !== String(level)) continue
      seen.add(card.id)
      result.push(card)
    }
  }
  return result
}

export function listLevels(decks, purpose, technology) {
  return unique(selectCards(decks, { purpose, technology }).map(card => card.level ?? null))
    .sort((a, b) => a === null ? 1 : b === null ? -1 : a - b)
}

export function defaultSelection(decks, path) {
  const deck = decks.find(item => item.path === path)
  const purpose = deck ? purposesOf(deck)[0] : 'Web制作'
  return { purpose, technology: deck ? technologyOf(deck) : listTechnologies(decks, purpose)[0] || '', level: 'all' }
}
