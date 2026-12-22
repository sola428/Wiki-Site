import { test } from 'node:test'
import assert from 'node:assert/strict'
import { createSidebarState } from '../.vitepress/theme/sidebar-state.mjs'

test('sidebar starts closed and opens manually on desktop and mobile', () => {
  const menu = createSidebarState()
  for (const compact of [false, true]) {
    menu.setCompact(compact)
    assert.equal(menu.state.opened, false)
    menu.toggle()
    assert.equal(menu.state.opened, true)
    menu.toggle()
    assert.equal(menu.state.opened, false)
    menu.toggle()
    menu.close()
    assert.equal(menu.state.opened, false)
  }
})

test('changing viewport mode closes the drawer while same-mode updates retain it', () => {
  const menu = createSidebarState()
  menu.toggle()
  menu.setCompact(false)
  assert.equal(menu.state.opened, true)
  menu.setCompact(true)
  assert.equal(menu.state.opened, false)
  menu.toggle()
  menu.setCompact(true)
  assert.equal(menu.state.opened, true)
  menu.setCompact(false)
  assert.equal(menu.state.opened, false)
})

test('reopening the site does not restore a temporarily opened drawer', () => {
  const menu = createSidebarState()
  menu.toggle()
  assert.equal(createSidebarState().state.opened, false)
})
