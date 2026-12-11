<script setup>
import { computed, onMounted, onUnmounted, provide, ref, watch } from 'vue'
import DefaultTheme from 'vitepress/theme'
import { useData, useRoute } from 'vitepress'
import { createSidebarState, sidebarKey } from './sidebar-state.mjs'

const menu = createSidebarState({
  getItem: key => window.localStorage.getItem(key),
  setItem: (key, value) => window.localStorage.setItem(key, value)
})
provide(sidebarKey, menu)
const { state } = menu
const { frontmatter, theme } = useData()
const route = useRoute()
const hasMenu = computed(() => frontmatter.value.sidebar !== false && frontmatter.value.layout !== 'home' && !!theme.value.sidebar)
const trigger = ref()
let closeTimer
const isMenuPart = element => !!element?.closest?.('.VPSidebar, .wiki-sidebar-trigger')
function cancelClose() { clearTimeout(closeTimer) }
function pointerOver(event) {
  if (!isMenuPart(event.target)) return
  cancelClose()
  if (event.pointerType === 'mouse' && event.target.closest('.wiki-sidebar-trigger')) menu.enter()
}
function pointerOut(event) {
  if (!isMenuPart(event.target) || isMenuPart(event.relatedTarget)) return
  cancelClose()
  if (state.hover) closeTimer = setTimeout(() => {
    if (!isMenuPart(document.activeElement)) menu.close()
  }, 180)
}
function focusOut(event) {
  if (!isMenuPart(event.relatedTarget) && !document.querySelector('.VPSidebar:hover, .wiki-sidebar-trigger:hover')) menu.close()
}
function outside(event) { if (!isMenuPart(event.target)) menu.close() }
function escape(event) {
  if (event.key === 'Escape' && !state.always && state.opened) {
    menu.close()
    trigger.value?.focus()
  }
}
watch(() => route.path, () => { cancelClose(); menu.close() })
watch(() => state.always, cancelClose)
onMounted(() => {
  menu.restore()
  document.addEventListener('pointerdown', outside)
  document.addEventListener('keydown', escape)
})
onUnmounted(() => {
  cancelClose()
  document.removeEventListener('pointerdown', outside)
  document.removeEventListener('keydown', escape)
})
</script>

<template>
  <div class="wiki-shell" :class="{ 'wiki-sidebar-unpinned': !state.always, 'wiki-sidebar-open': state.opened }"
    @pointerover="pointerOver" @pointerout="pointerOut" @focusout="focusOut">
    <button v-if="hasMenu && !state.always" ref="trigger" class="wiki-sidebar-trigger" type="button"
      aria-controls="VPSidebarNav" :aria-expanded="state.opened"
      :aria-label="state.opened ? '記事一覧を閉じる' : '記事一覧を開く'" @click="menu.toggle">
      <span aria-hidden="true">{{ state.opened ? '◁' : '▷' }}</span>
    </button>
    <DefaultTheme.Layout>
      <template v-for="(_, name) in $slots" #[name]="slotProps">
        <slot :name="name" v-bind="slotProps || {}" />
      </template>
    </DefaultTheme.Layout>
  </div>
</template>
