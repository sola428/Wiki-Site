import { test } from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs'
import * as Vue from 'vue'
import { parse, compileScript } from '@vue/compiler-sfc'

const moduleUrl=source=>'data:text/javascript;base64,'+Buffer.from(source).toString('base64')
const vue=JSON.stringify(import.meta.resolve('vue'))
const mockData=moduleUrl('export const useData=()=>globalThis.__siteNavigationData;export const withBase=value=>value')
const group=moduleUrl('import {h} from '+vue+';export default {props:["items"],setup(props){return()=>h("div",props.items.map(item=>h("a",{href:item.link},item.text)))}}')
const file=new URL('../.vitepress/theme/SiteNavigation.vue',import.meta.url)
const {descriptor}=parse(fs.readFileSync(file,'utf8'))
const source=compileScript(descriptor,{id:'site-navigation-test',inlineTemplate:true}).content
  .replace(/from (['"])vue\1/g,'from '+vue)
  .replace(/from (['"])vitepress\1/g,'from '+JSON.stringify(mockData))
  .replace(/from (['"])\.\/(?:ArticleFinder|ProgressDialog).vue\1/g,'from '+JSON.stringify(moduleUrl('export default "div"')))
  .replace(/from (['"])\.\/SidebarGroup.vue\1/g,'from '+JSON.stringify(group))
  .replace(/from (['"])(\.\/[^'"]+\.mjs)\1/g,(_,q,path)=>'from '+JSON.stringify(new URL(path,file).href))
const Navigation=(await import(moduleUrl(source))).default
const all=(node,predicate)=>[...(predicate(node)?[node]:[]),...(node.children||[]).flatMap(child=>all(child,predicate))]
const byClass=(node,name)=>all(node,n=>(n.props?.class||'').split(/\s+/).includes(name))
function mount(current) {
  const old=globalThis.__siteNavigationData
  const oldWindow=globalThis.window
  const storage=new Map()
  globalThis.window={addEventListener(){},removeEventListener(){},localStorage:{
    getItem:key=>storage.get(key), setItem:(key,value)=>storage.set(key,value)
  }}
  const data=globalThis.__siteNavigationData={theme:Vue.ref({siteTitle:'Wiki'}),site:Vue.ref({title:'Wiki'}),frontmatter:Vue.ref({}),page:Vue.ref({relativePath:'index.md'})}
  const flags=Vue.reactive({opened:false,compact:false})
  const renderer=Vue.createRenderer({
    createElement:tag=>({tag,props:{},children:[],focus(){},querySelector(){return null}}),
    createText:text=>({text}),createComment:comment=>({comment}),
    insert(node,parent,anchor){if(node.parent)node.parent.children.splice(node.parent.children.indexOf(node),1);node.parent=parent;const i=parent.children.indexOf(anchor);parent.children.splice(i<0?parent.children.length:i,0,node)},
    remove(node){if(node.parent)node.parent.children.splice(node.parent.children.indexOf(node),1)},
    setText(node,text){node.text=text},setElementText(node,text){node.text=text;node.children=[]},
    patchProp(node,key,_old,value){node.props[key]=value},parentNode:node=>node.parent,nextSibling:node=>node.parent?.children[node.parent.children.indexOf(node)+1]||null
  })
  const root={children:[]}
  const app=renderer.createApp({setup:()=>()=>Vue.h(Navigation,{...flags,items:[{text:'Home',link:'/'}],articles:current?[current]:[],current,onToggle:()=>{flags.opened=!flags.opened},onClose:()=>{flags.opened=false}})})
  app.mount(root)
  return {root,flags,data,storage,dispose(){app.unmount();globalThis.__siteNavigationData=old;globalThis.window=oldWindow}}
}
test('the header saves only published articles and keeps bookmarks separate from understanding',async()=>{
  const view=mount({key:'topic.html',link:'/topic.html',title:'Topic'})
  try{
    assert.equal(byClass(view.root,'sidebar-progress')[0].props['aria-haspopup'],'dialog')
    assert.equal(byClass(view.root,'wiki-search').length,1)
    const [home]=byClass(view.root,'site-navigation__title')
    const logos=all(home,n=>n.tag==='img')
    assert.equal(home.props.href,'/')
    assert.equal(logos.length,1)
    assert.equal(logos[0].props.src,'/wiki-logo.svg')
    assert.equal(logos[0].props.alt,view.data.theme.value.siteTitle)
    const save=byClass(view.root,'wiki-bookmark')[0]
    assert.equal(save.props['aria-pressed'],false)
    save.props.onClick()
    await Vue.nextTick()
    assert.equal(save.props['aria-pressed'],true)
    assert.deepEqual([...view.storage], [['wiki-saved-articles-v1','["topic.html"]']])
    save.props.onClick()
    await Vue.nextTick()
    assert.equal(save.props['aria-pressed'],false)
    assert.equal(view.storage.get('wiki-saved-articles-v1'),'[]')
  }finally{view.dispose()}
})
test('home, articles, study and learned pages retain the same single navigation instance despite page flags',async()=>{
  const view=mount()
  try{
    const button=byClass(view.root,'wiki-sidebar-trigger')[0]
    for(const frontmatter of [{layout:'home'},{sidebar:false},{layout:'flashcards'},{layout:'page',navbar:false}]){
      view.data.frontmatter.value=frontmatter
      await Vue.nextTick()
      assert.equal(byClass(view.root,'wiki-sidebar-trigger').length,1)
      assert.equal(byClass(view.root,'wiki-sidebar-trigger')[0],button)
      assert.equal(byClass(view.root,'site-navigation').length,1)
      assert.equal(byClass(view.root,'wiki-bookmark').length,0)
      assert.equal(byClass(view.root,'wiki-site-sidebar').length,1)
    }
  }finally{view.dispose()}
})
test('the shared compact menu opens and closes through its trigger and backdrop',async()=>{
  const view=mount()
  try{
    view.flags.compact=true
    await Vue.nextTick()
    const button=byClass(view.root,'wiki-sidebar-trigger')[0]
    button.props.onClick()
    await Vue.nextTick()
    assert.equal(button.props['aria-expanded'],true)
    byClass(view.root,'wiki-sidebar-backdrop')[0].props.onClick()
    await Vue.nextTick()
    assert.equal(button.props['aria-expanded'],false)
    assert.equal(byClass(view.root,'wiki-sidebar-backdrop').length,0)
  }finally{view.dispose()}
})
