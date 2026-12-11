<script setup>
import { inject } from 'vue'
import SidebarEntry from './SidebarEntry.vue'
import { sidebarKey } from './sidebar-state.mjs'
defineProps({ items: { type: Array, required: true } })
const menu = inject(sidebarKey)
</script>
<template>
  <div class="chapter-sidebar">
    <div class="sidebar-toolbar">

      <div v-if="menu" class="sidebar-preferences">
        <button class="sidebar-switch" type="button" role="switch" :aria-checked="menu.state.always"
          aria-label="記事一覧を常に表示" @click="menu.setAlways(!menu.state.always)">
          <span>常に表示</span><span class="switch-value">{{ menu.state.always ? 'ON' : 'OFF' }}</span>
        </button>
        <button class="sidebar-switch" type="button" role="switch" :aria-checked="menu.state.hover"
          aria-label="▷にマウスを重ねて記事一覧を開く" @click="menu.setHover(!menu.state.hover)">
          <span>▷で開く</span><span class="switch-value">{{ menu.state.hover ? 'ON' : 'OFF' }}</span>
        </button>
      </div>
    </div>
    <SidebarEntry v-for="item in items" :key="item.text || item.link || 'home'" :item="item" />
  </div>
</template>
