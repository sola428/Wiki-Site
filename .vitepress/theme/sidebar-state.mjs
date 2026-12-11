import { reactive } from 'vue'

export const sidebarKey = Symbol('wiki-sidebar')
export const storageKey = 'wiki-sidebar-preferences'

export function createSidebarState(storage) {
  const state = reactive({ always: true, hover: true, opened: false })
  function save() {
    try { storage?.setItem(storageKey, JSON.stringify({ always: state.always, hover: state.hover })) } catch {}
  }
  return {
    state,
    restore() {
      try {
        const saved = JSON.parse(storage?.getItem(storageKey) || 'null')
        if (typeof saved?.always === 'boolean') state.always = saved.always
        if (typeof saved?.hover === 'boolean') state.hover = saved.hover
      } catch {}
    },
    setAlways(value) { state.always = value; state.opened = false; save() },
    setHover(value) { state.hover = value; save() },
    enter() { if (!state.always && state.hover) state.opened = true },
    toggle() { if (!state.always) state.opened = !state.opened },
    close() { state.opened = false }
  }
}
