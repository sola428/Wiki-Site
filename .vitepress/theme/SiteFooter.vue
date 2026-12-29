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
    <nav aria-label="利用規約とプライバシー">
      <a :href="privacyHref" :aria-current="page.relativePath === 'privacy.md' ? 'page' : undefined">プライバシーポリシー</a>
      <a :href="withBase('/terms.html')" :aria-current="page.relativePath === 'terms.md' ? 'page' : undefined">利用規約・免責事項</a>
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
nav { display: flex; flex-wrap: wrap; gap: 4px 20px; }
a { display: inline-flex; align-items: center; min-height: 40px; text-underline-offset: 4px; }
a:hover, a:focus-visible, a[aria-current] { color: var(--vp-c-brand-1); text-decoration: underline; }
a:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
@media (max-width: 600px) {
  nav { justify-content: center; }
}
</style>
