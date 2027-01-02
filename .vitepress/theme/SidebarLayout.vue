<script setup>
import { computed, defineAsyncComponent, nextTick, onMounted, onUnmounted, provide, ref, watch } from 'vue'
import DefaultTheme from 'vitepress/theme-without-fonts'
import SiteNavigation from './SiteNavigation.vue'
import CurrentArticle from './CurrentArticle.vue'
import { articleDirectory } from './article-directory.mjs'
import { useData, useRoute } from 'vitepress'
import { createSidebarState } from './sidebar-state.mjs'
import { articleKey, createArticleUnderstanding, isCheckableArticle, understandingKey, understandingStorageKey } from './article-understanding.mjs'

const SectionCheck = defineAsyncComponent(() => import('./SectionCheck.vue'))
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
const { theme, page, frontmatter } = useData()
const route = useRoute()
const sidebarItems = computed(() => Array.isArray(theme.value.sidebar) ? theme.value.sidebar : [])
const articles = computed(() => articleDirectory(sidebarItems.value))
const current = computed(() => {
  const key = articleKey(page.value.relativePath)
  return articles.value.find(article => article.key === key)
})
const checkable = computed(() => frontmatter.value.sidebar !== false && !page.value.isNotFound && isCheckableArticle(current.value?.key))
const checked = computed(() => checkable.value && understanding.isChecked(current.value.key))
const trigger = ref()
const shell = ref()
let viewport, previousOverflow
let background = []
function closeMenu() {
  if (!state.opened) return
  menu.close()
  nextTick(() => trigger.value?.button?.focus({ preventScroll: true }))
}
function keyboard(event) {
  if (!state.opened) return
  if (event.key === 'Escape') {
    event.preventDefault()
    closeMenu()
  } else if (event.key === 'Tab' && state.compact) {
    const controls = [...shell.value.querySelectorAll('.VPSidebar a[href], .VPSidebar button, .VPSidebar summary, .VPSidebar input')]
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
}
function resize() { menu.setCompact(viewport.matches) }
watch(() => route.path, () => menu.close())
watch(() => state.compact && state.opened && sidebarItems.value.length > 0, async opened => {
  restoreBackground()
  if (!opened) return
  previousOverflow = document.body.style.overflow
  document.body.style.overflow = 'hidden'
  background = [...shell.value.querySelectorAll('.Layout, .site-navigation')].map(element => [element, element.inert])
  for (const [element] of background) element.inert = true
  await nextTick()
  if (!state.compact || !state.opened) return
  const sidebar = shell.value.querySelector('.VPSidebar')
  sidebar?.setAttribute('role', 'dialog')
  sidebar?.setAttribute('aria-modal', 'true')
  sidebar?.setAttribute('aria-label', '記事一覧')
  sidebar?.querySelector('button')?.focus({ preventScroll: true })
}, { flush: 'post' })
onMounted(() => {
  understanding.restore()
  window.addEventListener('storage', restoreChecks)
  viewport = window.matchMedia('(max-width: 959px)')
  resize()
  viewport.addEventListener('change', resize)
  document.addEventListener('keydown', keyboard)
})
onUnmounted(() => {
  restoreBackground()
  viewport?.removeEventListener('change', resize)
  window.removeEventListener('storage', restoreChecks)
  document.removeEventListener('keydown', keyboard)
})
</script>

<template>
  <div ref="shell" class="wiki-shell" :class="{ 'wiki-sidebar-open': state.opened, 'wiki-has-rail': sidebarItems.length }">
    <SiteNavigation ref="trigger" :items="sidebarItems" :articles="articles" :current="current"
      :opened="state.opened" :compact="state.compact" @toggle="menu.toggle" @close="closeMenu" />
    <DefaultTheme.Layout>
      <template #doc-before>
        <CurrentArticle :parents="current?.parents" @browse="trigger.openGroup($event)" />
      </template>
      <template #doc-footer-before>
        <SectionCheck v-if="checkable && frontmatter.sectionChecks?.length" :key="page.relativePath"
          :questions="frontmatter.sectionChecks" />
        <button v-if="checkable" type="button" class="article-complete" :aria-pressed="checked"
          aria-label="この記事を理解した" @click="understanding.setChecked(current.key, !checked)">
          {{ checked ? '理解済み' : '理解した' }}
        </button>
      </template>
      <template v-for="(_, name) in $slots" #[name]="slotProps">
        <slot :name="name" v-bind="slotProps || {}" />
      </template>
    </DefaultTheme.Layout>
  </div>
</template>
