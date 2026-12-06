import { test } from 'node:test'
import assert from 'node:assert/strict'
import { explanationURL } from '../.vitepress/theme/flashcard-explanations.mjs'

test('explanation URLs stay on the current publication and retain the requested heading', () => {
  const origin = 'https://example.com/Wiki-Site/cards.html'
  assert.equal(explanationURL('/Wiki-Site/terms.html?q=private#itp-003',origin,'/Wiki-Site/').href,'https://example.com/Wiki-Site/terms.html#itp-003')
  for(const href of ['https://other.example/terms.html#itp-003','/other/terms.html#itp-003','/Wiki-Site/terms.html','javascript:alert(1)','/Wiki-Site/image.svg#text']) {
    assert.equal(explanationURL(href,origin,'/Wiki-Site/'),null)
  }
  assert.equal(explanationURL('/terms.html#css',origin).hash,'#css')
})
