<script setup>
import { computed, nextTick, onMounted, onUnmounted, provide, ref, watch } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData, useRoute } from 'vitepress'
import { createSidebarState } from './sidebar-state.mjs'
import { createArticleUnderstanding, understandingKey, understandingStorageKey } from './article-understanding.mjs'

const menu = createSidebarState()
const understanding = createArticleUnderstanding({
  getItem: key => window.localStorage.getItem(key),
  setItem: (key, value) => window.localStorage.setItem(key, value)
})
provide(understandingKey, understanding)
function restoreChecks(event) {
  if (event.key === understandingStorageKey || event.key === null) understanding.restore()
}
const { state } = menu
const { frontmatter, theme } = useData()
const route = useRoute()
const hasMenu = computed(() => frontmatter.value.sidebar !== false && frontmatter.value.layout !== 'home' && !!theme.value.sidebar)
const expanded = computed(() => state.opened)
const trigger = ref()
const shell = ref()
let viewport, previousOverflow
let background = []
const isMenuPart = element => !!element?.closest?.('.VPSidebar, .wiki-sidebar-trigger')
function focusOut(event) {
  if (!state.compact && !isMenuPart(event.relatedTarget)) menu.close()
}
function outside(event) { if (!isMenuPart(event.target)) menu.close() }
function keyboard(event) {
  if (!state.opened) return
  if (event.key === 'Escape') {
    event.preventDefault()
    menu.close()
    trigger.value?.focus()
  } else if (event.key === 'Tab' && state.compact) {
    const controls = [trigger.value, ...shell.value.querySelectorAll('.VPSidebar a[href], .VPSidebar button, .VPSidebar summary, .VPSidebar input')]
      .filter(element => element && element.getClientRects().length && !element.disabled)
    const first = controls[0], last = controls.at(-1)
    if (event.shiftKey && (document.activeElement === first || !controls.includes(document.activeElement))) {
      event.preventDefault(); last?.focus()
    } else if (!event.shiftKey && (document.activeElement === last || !controls.includes(document.activeElement))) {
      event.preventDefault(); first?.focus()
    }
  }
}
function restoreBackground() {
  if (previousOverflow !== undefined) {
    document.body.style.overflow = previousOverflow
    previousOverflow = undefined
  }
  for (const [element, inert] of background) element.inert = inert
  background = []
  const sidebar = shell.value?.querySelector('.VPSidebar')
  sidebar?.removeAttribute('role')
  sidebar?.removeAttribute('aria-modal')
  sidebar?.removeAttribute('aria-label')
}
function resize() { menu.setCompact(viewport.matches) }
watch(() => route.path, () => menu.close())
watch(() => state.compact && state.opened && hasMenu.value, async opened => {
  restoreBackground()
  if (!opened) return
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  background = [...shell.value.querySelectorAll('.VPContent, .VPLocalNav, .current-article')].map(element => [element, element.inert])
  for (const [element] of background) element.inert = true
  await nextTick()
  if (!state.compact || !state.opened) return
  const sidebar = shell.value.querySelector('.VPSidebar')
  sidebar?.setAttribute('role', 'dialog')
  sidebar?.setAttribute('aria-modal', 'true')
  sidebar?.setAttribute('aria-label', '記事一覧')
  sidebar?.querySelector('nav')?.focus()
}, { flush: 'post' })
onMounted(() => {
  understanding.restore()
  window.addEventListener('storage', restoreChecks)
  viewport = window.matchMedia('(max-width: 959px)')
  resize()
  viewport.addEventListener('change', resize)
  document.addEventListener('pointerdown', outside)
  document.addEventListener('keydown', keyboard)
})
onUnmounted(() => {
  restoreBackground()
  viewport?.removeEventListener('change', resize)
  window.removeEventListener('storage', restoreChecks)
  document.removeEventListener('pointerdown', outside)
  document.removeEventListener('keydown', keyboard)
})
</script>

<template>
  <div ref="shell" class="wiki-shell wiki-sidebar-unpinned" :class="{ 'wiki-sidebar-open': state.opened }"
    @focusout="focusOut">
    <button v-if="hasMenu" ref="trigger" class="wiki-sidebar-trigger" type="button"
      aria-controls="VPSidebarNav" :aria-expanded="expanded"
      :aria-label="expanded ? '記事一覧を閉じる' : '記事一覧を開く'" :title="expanded ? '記事一覧を閉じる' : '記事一覧を開く'" @click="menu.toggle">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">
        <path d="M4 6h16M4 12h16M4 18h16" />
      </svg>
    </button>
    <button v-if="hasMenu && state.compact && state.opened" class="wiki-sidebar-backdrop"
      type="button" tabindex="-1" aria-label="記事一覧を閉じる" @click="menu.close" />
    <DefaultTheme.Layout>
      <template v-for="(_, name) in $slots" #[name]="slotProps">
        <slot :name="name" v-bind="slotProps || {}" />
      </template>
    </DefaultTheme.Layout>
  </div>
</template>