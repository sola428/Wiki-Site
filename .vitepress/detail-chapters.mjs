// Only the navigation hierarchy changes. URLs and saved article keys use the original path.
const subject = '01_HTML・CSS'
const details = '03_詳細/' + subject + '/'
const basics = '02_基礎/' + subject + '/'

export function detailPositions(paths, chapters) {
  const published = new Set(paths)
  const folders = new Map()
  for (const path of published) {
    if (!path.startsWith(basics)) continue
    const name = path.split('/')[2]
    const match = /^(\d+)_/.exec(name)
    if (match) folders.set(Number(match[1]), name)
  }

  const positions = new Map()
  for (const [number, articles] of Object.entries(chapters)) {
    const chapter = Number(number)
    const folder = folders.get(chapter)
    let section = 0
    for (const article of articles) {
      const path = details + article
      if (!published.has(path)) continue
      if (positions.has(path)) throw new Error('Duplicate detail article: ' + path)
      if (!folder) throw new Error('Missing basic chapter ' + chapter + ' for ' + path)
      section++
      const order = String(section).padStart(4, '0')
      positions.set(path, { chapter, section, menuPath: details + folder + '/' + order })
    }
  }
  return positions
}
