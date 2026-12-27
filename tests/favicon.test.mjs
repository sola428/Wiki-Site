import { test } from 'node:test'
import assert from 'node:assert/strict'
import { parse } from 'parse5'
import { favicon, withFavicon } from '../.vitepress/favicon.mjs'
import { inspectPage } from '../scripts/check.mjs'

for (const base of ['/', '/Wiki-Site/']) {
  test('standalone pages use the home icon without changing demo markup at ' + base, () => {
    const script = '<script>const sample = "<head></head>"</script>'
    for (const source of [
      '<!doctype html><html lang="ja"><head><meta charset="utf-8"><title>実演</title></head><body>',
      '<!doctype html><meta charset="utf-8"><title>実演</title>',
      '<!doctype html><html><body>',
      '<h1>実演</h1>'
    ]) {
      const html = withFavicon(source + script, base)
      const head = parse(html).childNodes.find(n => n.tagName === 'html').childNodes.find(n => n.tagName === 'head')
      const links = head.childNodes.filter(n => n.tagName === 'link')
      assert.equal(links.length, 1)
      assert.deepEqual(Object.fromEntries(links[0].attrs.map(a => [a.name, a.value])), favicon(base))
      assert.equal(html.replace(/<link [^>]+>/, ''), source + script)
      assert.equal(withFavicon(html, base), html)
    }
  })
}

test('replace competing icons and keep canonical links and other resources', () => {
  const canonical = '<link rel="canonical" href="/page">'
  const source = '<head>' + canonical + '<link rel="shortcut icon" href="old.ico"><link rel="ICON" href="old.svg"></head>'
  const changed = withFavicon(source, '/')
  assert.ok(changed.includes(canonical))
  assert.deepEqual(inspectPage(changed).icons, ['/favicon.svg'])
  assert.deepEqual(inspectPage(source).icons, ['old.ico', 'old.svg'])
  assert.deepEqual(inspectPage('<title>No icon</title>').icons, [])
})
