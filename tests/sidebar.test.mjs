import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createSidebarState, storageKey } from '../.vitepress/theme/sidebar-state.mjs'

test('sidebar supports both switches independently and always permits manual access', () => {
  const menu = createSidebarState()
  assert.equal(menu.state.always, true)
  menu.setHover(false)
  assert.equal(menu.state.always, true)
  menu.setAlways(false)
  menu.enter()
  assert.equal(menu.state.opened, false)
  menu.toggle()
  assert.equal(menu.state.opened, true)
  menu.close()
  menu.setHover(true)
  menu.enter()
  assert.equal(menu.state.opened, true)
  menu.close()
  assert.equal(menu.state.opened, false)
  menu.toggle()
  menu.setAlways(true)
  assert.equal(menu.state.opened, false)
  assert.equal(menu.state.hover, true)
  menu.enter()
  assert.equal(menu.state.opened, false)
})

test('preferences survive recreation without persisting a temporarily opened menu', () => {
  const values = new Map()
  const storage = { getItem: key => values.get(key), setItem: (key, value) => values.set(key, value) }
  const menu = createSidebarState(storage)
  menu.setAlways(false)
  menu.setHover(false)
  menu.toggle()
  const restored = createSidebarState(storage)
  restored.restore()
  assert.equal(restored.state.always, false)
  assert.equal(restored.state.hover, false)
  assert.equal(restored.state.opened, false)
  assert.deepEqual(JSON.parse(values.get(storageKey)), { always: false, hover: false })
})

test('broken or blocked storage leaves the menu usable', () => {
  for (const value of ['{', 'null', '{"always":"false","hover":0}']) {
    const menu = createSidebarState({ getItem: () => value, setItem() { throw Error('blocked') } })
    menu.restore()
    assert.equal(menu.state.always, true)
    assert.equal(menu.state.hover, true)
    menu.setAlways(false)
    menu.toggle()
    assert.equal(menu.state.opened, true)
  }
  const menu = createSidebarState({ getItem() { throw Error('blocked') } })
  assert.doesNotThrow(() => menu.restore())
})
