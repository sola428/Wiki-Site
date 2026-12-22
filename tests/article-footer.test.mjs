import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as Vue from 'vue'
import { parse, compileScript } from '@vue/compiler-sfc'
import { createArticleUnderstanding, understandingKey } from '../.vitepress/theme/article-understanding.mjs'

const moduleUrl = source => 'data:text/javascript;base64,' + Buffer.from(source).toString('base64')
const vitepress = moduleUrl('export const useData=()=>globalThis.__articleFooterData; export const withBase=value=>value')
const controls = moduleUrl('export const usePrevNext=()=>globalThis.__articleFooterControls')
const editLink = moduleUrl('export const useEditLink=()=>({url:"",text:""})')
const link = moduleUrl('export default "a"')
const updated = moduleUrl('export default "div"')
async function compile(file) {
  const url = new URL('../.vitepress/theme/' + file, import.meta.url)
  const { descriptor } = parse(fs.readFileSync(url, 'utf8'), { filename: file })
  let source = compileScript(descriptor, { id: file, inlineTemplate: true }).content
  source = source.replace(/from (['"])vue\1/g, 'from ' + JSON.stringify(import.meta.resolve('vue')))
    .replace(/from (['"])vitepress\1/g, 'from ' + JSON.stringify(vitepress))
    .replace(/from (['"])[^'"]*composables\/prev-next\1/g, 'from ' + JSON.stringify(controls))
    .replace(/from (['"])[^'"]*composables\/edit-link\1/g, 'from ' + JSON.stringify(editLink))
    .replace(/from (['"])[^'"]*components\/VPLink.vue\1/g, 'from ' + JSON.stringify(link))
    .replace(/from (['"])[^'"]*components\/VPDocFooterLastUpdated.vue\1/g, 'from ' + JSON.stringify(updated))
    .replace(/from (['"])(\.{1,2}\/[^'"]+)\1/g, (_all, _quote, relative) => 'from ' + JSON.stringify(new URL(relative, url).href))
  return (await import(moduleUrl(source))).default
}
const Footer = await compile('ArticleFooter.vue')
const Entry = await compile('SidebarEntry.vue')
function mount(prev, next, understanding) {
  globalThis.__articleFooterData = { theme: Vue.ref({}), page: Vue.ref({relativePath:'current.md'}), frontmatter: Vue.ref({}) }
  globalThis.__articleFooterControls = Vue.ref({prev, next})
  const renderer = Vue.createRenderer({
    createElement: tag => ({tag,props:{},children:[]}),
    createText: text => ({text}), createComment: comment => ({comment}),
    insert(node,parent,anchor) {
      if(node.parent) node.parent.children.splice(node.parent.children.indexOf(node),1)
      node.parent=parent
      const index=parent.children.indexOf(anchor)
      parent.children.splice(index<0?parent.children.length:index,0,node)
    },
    remove(node) { node.parent?.children.splice(node.parent.children.indexOf(node),1) },
    setText(node,text) {node.text=text}, setElementText(node,text) {node.text=text;node.children=[]},
    patchProp(node,key,_old,value) {node.props[key]=value},
    parentNode: node=>node.parent, nextSibling: node=>node.parent?.children[node.parent.children.indexOf(node)+1]
  })
  const root={children:[]}
  const app=renderer.createApp({setup() {
    Vue.provide(understandingKey,understanding)
    return ()=>Vue.h('div',null,[Vue.h(Footer),Vue.h('aside',null,[prev,next].filter(Boolean).map(item=>Vue.h(Entry,{item})))])
  }})
  app.mount(root)
  return {root, close() {app.unmount();delete globalThis.__articleFooterData;delete globalThis.__articleFooterControls}}
}
function all(node,predicate) {return [...(predicate(node)?[node]:[]),...(node.children||[]).flatMap(child=>all(child,predicate))]}
const checkboxes=node=>all(node,n=>n.tag==='input'&&n.props.type==='checkbox')

test('footer and sidebar article checks update each other and survive reload without navigating',async()=>{
  const values=new Map(), storage={getItem:key=>values.get(key),setItem:(key,value)=>values.set(key,value)}
  const understanding=createArticleUnderstanding(storage)
  const prev={link:'/previous.html',text:'前の記事'},next={link:'/next.html',text:'次の記事'}
  const mounted=mount(prev,next,understanding)
  try {
    const footer=all(mounted.root,n=>n.tag==='footer')[0], sidebar=all(mounted.root,n=>n.tag==='aside')[0]
    assert.equal(checkboxes(footer).length,2)
    assert.equal(checkboxes(sidebar).length,2)
    checkboxes(footer)[0].props.onChange({target:{checked:true}})
    await Vue.nextTick()
    assert.equal(checkboxes(sidebar)[0].props.checked,true)
    assert.equal(checkboxes(sidebar)[1].props.checked,false)
    assert.deepEqual(all(footer,n=>n.tag==='a').map(n=>n.props.href),['/previous.html','/next.html'])
    assert.equal(globalThis.__articleFooterData.page.value.relativePath,'current.md')
    checkboxes(sidebar)[0].props.onChange({target:{checked:false}})
    checkboxes(sidebar)[1].props.onChange({target:{checked:true}})
    await Vue.nextTick()
    assert.equal(checkboxes(footer)[0].props.checked,false)
    assert.equal(checkboxes(footer)[1].props.checked,true)
    const restored=createArticleUnderstanding(storage);restored.restore()
    assert.equal(restored.isChecked(next.link),true)
    assert.equal(restored.isChecked(prev.link),false)
  } finally {mounted.close()}
})

test('home, external links and a missing previous article do not create unrelated checks',()=>{
  for(const prev of [null,{link:'/',text:'ホーム'},{link:'https://example.com/other.html',text:'外部'}]) {
    const mounted=mount(prev,{link:'/next.html',text:'次の記事'},createArticleUnderstanding())
    try {
      const footer=all(mounted.root,n=>n.tag==='footer')[0]
      assert.equal(checkboxes(footer).length,1)
      assert.equal(checkboxes(footer)[0].props['aria-label'],'次の記事を理解した')
      assert.ok(all(footer,n=>n.tag==='a'&&n.props.href==='/next.html').length)
    } finally {mounted.close()}
  }
})
