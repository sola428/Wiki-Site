// Display only: keep source paths and existing heading anchors unchanged.
export function displayTitle(value) {
  return value.replace(/^(?:[0-9０-９]+(?:\\?_+|[.．、:：)）]\s*|\s+)|[①-⑳㉑-㉟㊱-㊿⑴-⒇❶-❿]\s*)+/, '').trim()
}
// The first two levels are the category and subject, even when numbered.
export function chapterIn(folders) {
  const index = folders.findIndex((name, i) => i >= 2 && /^\d+_/.test(name))
  if (index < 0) return
  const number = Number.parseInt(folders[index], 10)
  if (number > 0) return { index, number }
}

export function articleNumbers(relativePath) {
  const folders = relativePath.split('/')
  const filename = folders.pop()
  const chapter = chapterIn(folders)
  const section = Number(/^(\d+)_/.exec(filename)?.[1])
  if (chapter && section > 0) return { chapter: chapter.number, section }
}

export function sidebarFolder(folders) {
  const name = folders.at(-1)
  const text = folders.length === 1 && name === '04_参照' ? '辞書' : displayTitle(name)
  const chapter = chapterIn(folders)
  return chapter?.index === folders.length - 1 ? { text, chapterNumber: chapter.number } : { text }
}

export function displayTitles(md) {
  // Heading IDs are assigned before rendering. Only alter visible H1 tokens.
  const render = md.renderer.rules.heading_open || ((tokens, i, options, env, self) => self.renderToken(tokens, i, options))
  md.renderer.rules.heading_open = (tokens, i, options, env, self) => {
    const inline = tokens[i + 1]
    if (tokens[i].tag === 'h1' && inline?.type === 'inline') {
      const original = inline.content
      const first = inline.children?.find(t => t.type === 'text')
      if (first) first.content = displayTitle(first.content)
      inline.content = displayTitle(inline.content)
      for (const child of inline.children || []) {
        const label = child.attrGet('aria-label')
        if (label) child.attrSet('aria-label', label.replace(original, inline.content))
      }
    }
    return render(tokens, i, options, env, self)
  }
}
