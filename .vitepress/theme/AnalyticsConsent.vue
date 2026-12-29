<script setup>
import { nextTick, onMounted, onUnmounted, ref } from 'vue'

defineProps({ privacyHref: String, inline: Boolean, settings: Boolean })
const enabled = ref(false)
const choice = ref('unknown')
let analytics, unsubscribe
onMounted(async () => {
  analytics = window.__wikiAnalytics
  if (!analytics?.enabled) return
  enabled.value = true
  choice.value = analytics.getConsent()
  unsubscribe = analytics.subscribe(value => { choice.value = value })
  await nextTick()
  analytics.trackPage()
})
onUnmounted(() => unsubscribe?.())
function select(value) {
  analytics?.setConsent(value)
}
</script>

<template>
  <aside v-if="enabled && (settings || choice === 'unknown')" class="analytics"
    :class="{ 'analytics-inline': inline || settings }" aria-label="アクセス解析の設定">
    <div class="analytics-panel">
      <p v-if="settings" role="status">
        <template v-if="choice === 'granted'">このブラウザーではアクセス解析を許可しています。</template>
        <template v-else-if="choice === 'denied'">このブラウザーではアクセス解析を許可していません。</template>
        <template v-else>まだ選択していません。アクセス解析は停止中です。</template>
      </p>
      <template v-else>
        <h2>アクセス解析について</h2>
        <p>サイトの改善のため、許可した場合のみ、Cookieなどを使って閲覧ページなどの情報をGoogle アナリティクスに送信します。許可しなくても学習できます。</p>
        <div class="analytics-links">
          <a :href="privacyHref">プライバシーポリシー</a>
          <a href="https://policies.google.com/technologies/partner-sites?hl=ja" target="_blank" rel="noopener noreferrer">Googleによるデータの利用について</a>
        </div>
      </template>
      <div class="analytics-actions">
        <button v-if="choice !== 'denied'" type="button" @click="select('denied')">{{ choice === 'granted' ? '許可を取り消す' : '許可しない' }}</button>
        <button v-if="choice !== 'granted'" type="button" @click="select('granted')">許可する</button>
      </div>
    </div>
  </aside>
</template>

<style scoped>
.analytics { position: fixed; right: 12px; bottom: 12px; z-index: 80; max-width: calc(100vw - 24px); color: var(--vp-c-text-1); font-size: 13px; line-height: 1.7; }
.analytics-panel { width: 380px; max-width: 100%; max-height: calc(100dvh - 24px); overflow: auto; padding: 18px; border: 1px solid var(--vp-c-divider); border-radius: 10px; background: var(--vp-c-bg); box-shadow: 0 4px 20px #0002; }
.analytics-inline { position: static; width: 100%; max-width: none; margin-top: 18px; }
.analytics-inline .analytics-panel { width: 100%; max-height: none; box-shadow: none; }
.analytics p[role="status"] { margin: 0; font-size: 15px; }
.analytics p[role="status"] + .analytics-actions { max-width: 22rem; }
.analytics-links { display: grid; justify-items: start; gap: 6px; }
.analytics h2 { margin: 0 0 8px; font-size: 16px; font-weight: 600; }
.analytics p { margin: 8px 0; }
.analytics a { color: var(--vp-c-brand-1); text-decoration: underline; }
.analytics-actions { display: flex; flex-wrap: wrap; gap: 10px; margin-top: 14px; }
.analytics button { min-height: 40px; padding: 8px 12px; border: 1px solid var(--vp-c-divider); border-radius: 6px; background: var(--vp-c-bg); cursor: pointer; }
.analytics button:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 3px; }
.analytics-actions button { flex: 1; white-space: nowrap; }
@media print { .analytics { display: none; } }
@media (max-width: 420px) { .analytics-panel { width: calc(100vw - 24px); } }
</style>
