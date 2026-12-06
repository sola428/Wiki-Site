export function explanationURL(href, origin, base = '/') {
  try {
    const url = new URL(href, origin)
    if (url.origin !== new URL(origin).origin || !url.pathname.startsWith(base) || !url.pathname.endsWith('.html') || !url.hash) return null
    url.search = ''
    return url
  } catch { return null }
}
export function extractExplanation(html, url, Parser = DOMParser) {
  const doc = new Parser().parseFromString(html, 'text/html')
  const article = doc.querySelector('.vp-doc')
  const target = doc.getElementById(decodeURIComponent(url.hash.slice(1)))
  if (!article || !target || !article.contains(target)) throw new Error('Missing explanation')
  const selector = 'h1,h2,h3,h4,h5,h6'
  let heading = target.closest(selector)
  if (!heading) {
    heading = [...article.querySelectorAll(selector)].find(node => target.compareDocumentPosition(node) & 4)
  }
  if (!heading || !article.contains(heading)) throw new Error('Missing heading')
  const level = Number(heading.tagName.slice(1))
  let end = heading.nextElementSibling
  while (end && !(end.matches(selector) && Number(end.tagName.slice(1)) <= level)) end = end.nextElementSibling
  const range = doc.createRange()
  range.setStartAfter(heading)
  if (end) range.setEndBefore(end)
  else range.setEndAfter(article.lastChild)
  const body = doc.createElement('div')
  body.append(range.cloneContents())
  for (const node of body.querySelectorAll('script,style,iframe,object,embed,form,.header-anchor,a[id]:not([href])')) node.remove()
  for (const node of body.querySelectorAll('[id]')) node.removeAttribute('id')
  for (const node of body.querySelectorAll('[href],[src]')) {
    for (const name of ['href','src']) {
      if (!node.hasAttribute(name)) continue
      const link = new URL(node.getAttribute(name), url)
      if (['http:','https:'].includes(link.protocol)) node.setAttribute(name, link.href)
      else node.removeAttribute(name)
      if (name === 'href' && link.hash && link.origin === url.origin) node.classList.add('vp-raw')
    }
  }
  const title = heading.cloneNode(true)
  title.querySelector('.header-anchor')?.remove()
  return { title: title.textContent.trim(), html: body.innerHTML }
}
