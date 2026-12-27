import { parse } from 'parse5'

export function favicon(base) {
  return { rel: 'icon', type: 'image/svg+xml', href: base + 'favicon.svg' }
}

export function faviconLink(base) {
  const { rel, type, href } = favicon(base)
  const url = href.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;')
  return `<link rel="${rel}" type="${type}" href="${url}">`
}

// Standalone demos bypass VitePress. Only splice the icon tags, leaving the
// original scripts, styles, and markup (including omitted head tags) intact.
export function withFavicon(html, base) {
  const doc = parse(html, { sourceCodeLocationInfo: true })
  const root = doc.childNodes.find(node => node.tagName === 'html')
  const head = root.childNodes.find(node => node.tagName === 'head')
  const icons = head.childNodes.filter(node => node.tagName === 'link' &&
    node.attrs.some(a => a.name === 'rel' && /(?:^|\s)icon(?:\s|$)/i.test(a.value)))
  const tag = faviconLink(base)
  if (icons.length) {
    for (let i = icons.length - 1; i >= 0; i--) {
      const { startOffset, endOffset } = icons[i].sourceCodeLocation
      html = html.slice(0, startOffset) + (i === 0 ? tag : '') + html.slice(endOffset)
    }
    return html
  }
  const charset = head.childNodes.find(node => node.tagName === 'meta' && node.attrs.some(a => a.name === 'charset'))
  const offset = charset?.sourceCodeLocation.endOffset ?? head.sourceCodeLocation?.startTag.endOffset
    ?? root.sourceCodeLocation?.startTag.endOffset ?? doc.childNodes.find(node => node.nodeName === '#documentType')?.sourceCodeLocation.endOffset ?? 0
  return html.slice(0, offset) + tag + html.slice(offset)
}
