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
const Header = await compile('CurrentArticle.vue')
function mount(prev, next, understanding, withHeader = false) {
  globalThis.__articleFooterData = { theme: Vue.ref({}), page: Vue.ref({relativePath:'current.md', title:'01_現在の記事'}), frontmatter: Vue.ref({}) }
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
    return ()=>Vue.h('div',null,[
      withHeader ? Vue.h('header',null,[Vue.h(Header)]) : null,
      Vue.h(Footer),
      Vue.h('aside',null,[prev,next,withHeader && {link:'/current.html',text:'現在の記事'}].filter(Boolean).map(item=>Vue.h(Entry,{item})))
    ])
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


test('header follows the current article and shares checks with the sidebar across navigation',async()=>{
  const understanding=createArticleUnderstanding()
  const mounted=mount(null,null,understanding,true)
  try {
    const header=all(mounted.root,n=>n.tag==='header')[0], sidebar=all(mounted.root,n=>n.tag==='aside')[0]
    assert.equal(checkboxes(header)[0].props['aria-label'],'現在の記事を理解した')
    checkboxes(header)[0].props.onChange({target:{checked:true}})
    await Vue.nextTick()
    assert.equal(checkboxes(sidebar)[0].props.checked,true)
    assert.equal(globalThis.__articleFooterData.page.value.relativePath,'current.md')
    globalThis.__articleFooterData.page.value={relativePath:'other.md',title:'02_別の記事'}
    await Vue.nextTick()
    assert.equal(checkboxes(header)[0].props['aria-label'],'別の記事を理解した')
    assert.equal(checkboxes(header)[0].props.checked,false)
    checkboxes(header)[0].props.onChange({target:{checked:true}})
    await Vue.nextTick()
    assert.equal(understanding.isChecked('/other.html'),true)
    checkboxes(sidebar)[0].props.onChange({target:{checked:false}})
    globalThis.__articleFooterData.page.value={relativePath:'current.md',title:'01_現在の記事'}
    await Vue.nextTick()
    assert.equal(checkboxes(header)[0].props.checked,false)
    assert.equal(understanding.isChecked('/other.html'),true)
  } finally {mounted.close()}
})

test('header does not create article checks for home, flashcards, hidden sidebar pages or 404 pages',async()=>{
  const mounted=mount(null,null,createArticleUnderstanding(),true)
  try {
    const header=all(mounted.root,n=>n.tag==='header')[0]
    for(const [page,frontmatter] of [
      [{relativePath:'index.md',title:'ホーム'},{}],
      [{relativePath:'deck.md',title:'暗記'},{layout:'flashcards'}],
      [{relativePath:'private.md',title:'一覧'},{sidebar:false}],
      [{relativePath:'404.md',title:'Not Found',isNotFound:true},{}]
    ]) {
      globalThis.__articleFooterData.page.value=page
      globalThis.__articleFooterData.frontmatter.value=frontmatter
      await Vue.nextTick()
      assert.equal(checkboxes(header).length,0)
    }
  } finally {mounted.close()}
})


test('header shows the chapter and section without treating the learning category as a chapter',async()=>{
  const mounted=mount(null,null,createArticleUnderstanding(),true)
  try {
    const header=all(mounted.root,n=>n.tag==='header')[0]
    for(const [relativePath,title,expected] of [
      ['01_intro/01_html-css/05_boxes/02_margin-padding.md','02_margin and padding','5章2節 margin and padding'],
      ['02_basics/01_html-css/09_layout/07_margin.md','07_margin','9章7節 margin'],
      ['02_basics/02_JavaScript/01_function.md','01_function','function'],
      ['01_intro/01_html-css/05_boxes/00_map.md','00_map','map']
    ]) {
      globalThis.__articleFooterData.page.value={relativePath,title}
      await Vue.nextTick()
      const label=all(header,n=>n.tag==='label')[0]
      const name=all(header,n=>n.tag==='span'&&n.props.class==='current-article-name')[0]
      assert.equal(name.text,expected)
      assert.equal(label.props.title,expected)
      assert.equal(checkboxes(header)[0].props['aria-label'],expected.replace(/^\d+章\d+節 /,'')+'を理解した')
    }
  } finally {mounted.close()}
})


test('detail header follows the menu placement and resets when leaving the article', async () => {
  const mounted = mount(null, null, createArticleUnderstanding(), true)
  try {
    const { page, frontmatter } = globalThis.__articleFooterData
    const label = () => all(mounted.root, n => n.tag === 'span' && n.props.class === 'current-article-name')[0].text
    page.value = { relativePath: '03_詳細/01_HTML・CSS/09_レイアウト/Grid/12_親子.md', title: '12_親子' }
    frontmatter.value = { detailNumbers: { chapter: 11, section: 2 } }
    await Vue.nextTick()
    assert.equal(label(), '11章2節 親子')
    page.value = { relativePath: '02_基礎/01_HTML・CSS/09_レイアウト/03_配置.md', title: '03_配置' }
    frontmatter.value = {}
    await Vue.nextTick()
    assert.equal(label(), '9章3節 配置')
  } finally { mounted.close() }
})

test('dictionary and memorization navigation keeps links without understanding checkboxes', async()=>{
  for (const [prev,next,expected] of [
    [{link:'/04_参照/用語.html',text:'辞書'},{link:'/08_暗記/01_暗記の使い方.html',text:'暗記'},0],
    [{link:'/02_基礎/記事.html',text:'記事'},{link:'/04_%E5%8F%82%E7%85%A7/term.html',text:'辞書'},1]
  ]) {
    const mounted=mount(prev,next,createArticleUnderstanding())
    try {
      const footer=all(mounted.root,n=>n.tag==='footer')[0], sidebar=all(mounted.root,n=>n.tag==='aside')[0]
      assert.equal(checkboxes(footer).length,expected)
      assert.equal(checkboxes(sidebar).length,expected)
      assert.deepEqual(all(footer,n=>n.tag==='a').map(n=>n.props.href),[prev.link,next.link])
      assert.deepEqual(all(sidebar,n=>n.tag==='a').map(n=>n.props.href),[prev.link,next.link])
    } finally {mounted.close()}
  }
})

test('dictionary and memorization header retains its title without a checkbox or label', async()=>{
  const mounted=mount(null,null,createArticleUnderstanding(),true)
  try {
    const header=all(mounted.root,n=>n.tag==='header')[0]
    for (const relativePath of ['04_参照/用語.md','08_暗記/01_暗記の使い方.md','08_%E6%9A%97%E8%A8%98/資格試験/使い方.md']) {
      globalThis.__articleFooterData.page.value={relativePath,title:'01_使い方'}
      await Vue.nextTick()
      assert.equal(checkboxes(header).length,0)
      assert.equal(all(header,n=>n.tag==='label').length,0)
      assert.equal(all(header,n=>n.tag==='span'&&n.props.class==='current-article-name')[0].text,'使い方')
    }
    globalThis.__articleFooterData.page.value={relativePath:'02_基礎/記事.md',title:'記事'}
    await Vue.nextTick()
    assert.equal(checkboxes(header).length,1)
  } finally {mounted.close()}
})
