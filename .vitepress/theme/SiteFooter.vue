<script setup>
import { useData, withBase } from 'vitepress'
import AnalyticsConsent from './AnalyticsConsent.vue'

const { page } = useData()
const privacyHref = withBase('/privacy.html')
</script>

<template>
  <AnalyticsConsent v-if="page.relativePath !== 'privacy.md'" :privacy-href="privacyHref"
    :inline="page.relativePath === 'terms.md'" />
  <footer class="site-footer" aria-label="サイトのご案内">
    <nav aria-label="サイトのご案内">
      <a :href="privacyHref" :aria-current="page.relativePath === 'privacy.md' ? 'page' : undefined">プライバシーポリシー</a>
      <a :href="withBase('/terms.html')" :aria-current="page.relativePath === 'terms.md' ? 'page' : undefined">利用規約・免責事項</a>
      <a href="https://app.sapolova.com/at/wiki" target="_blank" rel="noopener noreferrer" aria-label="運営へのご協力（サポラバを新しいタブで開く）">運営へのご協力</a>
    </nav>
  </footer>
</template>

<style scoped>
.site-footer {
  margin-top: 32px;
  padding-top: 16px;
  border-top: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-2);
  font-size: 13px;
  line-height: 1.6;
}
nav { display: flex; flex-wrap: wrap; align-items: center; gap: 4px 20px; }
a { display: inline-flex; align-items: center; min-height: 40px; text-underline-offset: 4px; }
a:hover, a:focus-visible, a[aria-current] { color: var(--vp-c-brand-1); text-decoration: underline; }
a:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
@media (max-width: 600px) {
  nav { justify-content: center; column-gap: 12px; }
}
@media (max-width: 400px) {
  nav { font-size: 12px; column-gap: 10px; }
}
</style>
