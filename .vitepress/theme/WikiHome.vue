<script setup>
import { computed, ref } from 'vue'
import { useData, withBase } from 'vitepress'
import { data as updates } from './recent-articles.data.js'
import { articleDirectory } from './article-directory.mjs'
import { articleKey } from './article-understanding.mjs'

const { theme } = useData()
const recent = computed(() => {
  const articles = new Map(articleDirectory(theme.value.sidebar).map(item => [item.key, item]))
  return updates.flatMap(({ file, date }) => {
    const article = articles.get(articleKey(file))
    return article ? [{ ...article, date }] : []
  })
})

const pageSize = 5
const page = ref(1)
const pageCount = computed(() => Math.ceil(recent.value.length / pageSize))
const visibleArticles = computed(() => recent.value.slice((page.value - 1) * pageSize, page.value * pageSize))
const pageNumbers = computed(() => {
  const first = Math.max(1, Math.min(page.value - 2, pageCount.value - 4))
  return Array.from({ length: Math.min(5, pageCount.value) }, (_, index) => first + index)
})

const list = ref(null)
const listHeight = ref(null)
function changePage(number) {
  if (number === page.value || number < 1 || number > pageCount.value) return
  // Keep the controls stationary even if the last page has fewer than five articles.
  if (page.value === 1) listHeight.value = list.value.getBoundingClientRect().height + 'px'
  page.value = number
}
</script>

<template>
  <div class="wiki-home">
    <header class="home-intro">
      <div class="subject">HTML &amp; CSS</div>
      <h1><span>Web制作の<em>「なぜ？」</em>を、</span><span>ひとつずつ。</span></h1>
      <p>同じCSSなのに、親要素が変わると配置がずれる。<br>制作中に出会った疑問から、ブラウザが表示を決める仕組みをひもときます。</p>
    </header>

    <section v-if="recent.length" aria-labelledby="recent-articles">
      <h2 id="recent-articles">最近更新した記事</h2>
      <ul ref="list" :style="{ height: page === 1 ? null : listHeight }" :class="{ paged: page > 1 }">
        <li v-for="article in visibleArticles" :key="article.key">
          <a :href="withBase(article.link)">
            <time :datetime="article.date">{{ article.date.replaceAll('-', '.') }}</time>
            <span class="headline">{{ article.title }}</span>
            <span class="topic">{{ article.parents[0] }}<span v-if="article.parents[1]">{{ article.parents[1] }}</span></span>
            <svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor"
              stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 12h16m-7-7 7 7-7 7" />
            </svg>
          </a>
        </li>
      </ul>
      <nav v-if="pageCount > 1" class="recent-pages" aria-label="最近更新した記事のページ切り替え">
        <button type="button" :disabled="page === 1" aria-label="前のページ" @click="changePage(page - 1)">前</button>
        <button v-for="number in pageNumbers" :key="number" type="button"
          :aria-current="number === page ? 'page' : undefined" :aria-label="number + 'ページ目'"
          @click="changePage(number)">{{ number }}</button>
        <button type="button" :disabled="page === pageCount" aria-label="次のページ" @click="changePage(page + 1)">次</button>
        <span class="sr-only" role="status">{{ pageCount }}ページ中{{ page }}ページ目</span>
      </nav>
    </section>
  </div>
</template>

<style scoped>
.wiki-home { container-type: inline-size; color: #152f28; }
.home-intro { padding: clamp(16px, 4cqw, 48px) 0 clamp(35px, 5.4cqw, 60px); }
.subject {
  display: flex;
  align-items: center;
  gap: 13px;
  color: var(--vp-c-brand-1);
  font: 600 13px/1.3 var(--vp-font-family-mono);
  letter-spacing: .1em;
}
.subject::before { content: ""; width: 37px; height: 2px; background: currentColor; }
.wiki-home .home-intro h1 {
  margin: 21px 0 20px;
  color: #112f28;
  font-size: 4.78cqw;
  line-height: 1.35;
  letter-spacing: -.045em;
}
h1 em { color: var(--vp-c-brand-1); font-style: normal; }
h1 span { display: inline-block; }
.wiki-home .home-intro p {
  margin: 0;
  font-size: clamp(15px, 1.78cqw, 18px);
  line-height: 1.95;
  color: #3e524b;
}
.wiki-home section { position: relative; border-top: 2px solid #244b40; }
.wiki-home section h2 { margin: 0; padding: 25px 0 21px; font-size: clamp(21px, 2.36cqw, 26px); }
.wiki-home ul { margin: 0; padding: 0; list-style: none; }
.wiki-home ul li { margin: 0; border-top: 1px solid var(--vp-c-divider); }
.wiki-home li:last-child { border-bottom: 1px solid var(--vp-c-divider); }
.wiki-home li a {
  display: grid;
  grid-template-columns: 7rem 1fr auto 21px;
  gap: 22px;
  align-items: center;
  padding: 22px 8px 22px 0;
  text-decoration: none;
  color: inherit;
  line-height: 1.65;
}
time { color: var(--vp-c-text-2); font: 450 .88rem/1.5 var(--vp-font-family-mono); }
.headline { font-size: clamp(16px, 1.8cqw, 19px); font-weight: 550; text-wrap: pretty; }
.topic { display: flex; align-items: center; color: var(--vp-c-brand-1); font-size: .83rem; }
.topic span { border-left: 1px solid #b0c6bc; line-height: 1.1; padding-left: 10px; margin-left: 10px; }
svg { color: var(--vp-c-brand-1); }
.wiki-home li a:is(:hover, :focus-visible) .headline {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
  text-underline-offset: 4px;
}
.wiki-home li a:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 2px; }
.wiki-home ul.paged {
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  box-shadow: inset 0 -1px var(--vp-c-divider);
}
.paged li { display: grid; flex: 1 0 auto; max-height: 20%; min-height: min-content; }
.wiki-home .paged li a { align-content: center; padding-block: 4px; }
.wiki-home .paged li a:focus-visible { outline-offset: -2px; }
/* Use the existing 32px gap above the footer without adding to the page height. */
.recent-pages {
  position: absolute;
  inset: 100% 0 auto;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: clamp(2px, 1cqw, 8px);
  height: 32px;
  color: var(--vp-c-brand-1);
  font-size: 14px;
  font-weight: 550;
  font-variant-numeric: tabular-nums;
}
.recent-pages button {
  min-width: 32px;
  height: 26px;
  padding-inline: 5px;
  border-radius: 6px;
  line-height: 1;
}
.recent-pages button:disabled { opacity: .45; cursor: default; }
.recent-pages button:enabled:hover { background: var(--vp-c-brand-soft); }
.recent-pages button[aria-current="page"] { background: var(--vp-c-brand-1); color: white; }
.recent-pages button:focus-visible { outline: 2px solid var(--vp-c-brand-1); outline-offset: 1px; }
.recent-pages .sr-only { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
@container (max-width: 710px) {
  .home-intro { padding: 14px 0 32px; }
  .subject { font-size: 12px; }
  .wiki-home .home-intro h1 { font-size: clamp(23px, 7.7cqw, 39px); line-height: 1.4; margin: 16px 0; }
  .wiki-home .home-intro p { font-size: 15px; line-height: 1.85; }
  .home-intro br { display: none; }
  .wiki-home section h2 { padding: 19px 0 16px; }
  .wiki-home li a { grid-template-columns: auto 1fr 20px; gap: 5px 15px; padding: 16px 0; }
  .topic, time { font-size: .77rem; }
  .topic { grid-column: 2; grid-row: 1; }
  .headline { grid-column: 1 / 3; line-height: 1.6; }
  svg { grid-column: 3; grid-row: 1 / 3; width: 18px; }
}
</style>
