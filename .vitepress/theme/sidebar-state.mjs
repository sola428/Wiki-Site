import { reactive } from 'vue'

export function createSidebarState() {
  const state = reactive({ opened: false, compact: false })
  return {
    state,
    setCompact(value) {
      if (state.compact !== value) state.opened = false
      state.compact = value
    },
    toggle() { state.opened = !state.opened },
    close() { state.opened = false }
  }
}
