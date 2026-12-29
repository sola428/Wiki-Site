import { defineAsyncComponent, h, nextTick } from 'vue'
import { inBrowser, useData } from 'vitepress'
import { attachAnalytics } from '../analytics.mjs'
import AnalyticsConsent from './AnalyticsConsent.vue'
import SiteFooter from './SiteFooter.vue'
import Flashcards from './Flashcards.vue'
import LearnedCards from './LearnedCards.vue'
import StudyDemo from './StudyDemo.vue'
import WikiProgress from './WikiProgress.vue'
import DefaultTheme from 'vitepress/theme'
import AnimationPlayer from './AnimationPlayer.vue'
import SidebarLayout from './SidebarLayout.vue'
import './style.css'
import './layout.css'

const Workbook = defineAsyncComponent(() => import('./Workbook.vue'))

export default {
  extends: DefaultTheme,
  Layout: {
    setup() {
      const { frontmatter } = useData()
      return () => {
        const layout = frontmatter.value.layout
        const slot = ['flashcards', 'workbook'].includes(layout) ? 'layout-bottom' : 'doc-after'
        return h(SidebarLayout, { class: { 'wiki-flashcards': layout === 'flashcards', 'wiki-workbook': layout === 'workbook' } }, {
          [slot]: () => h(SiteFooter)
        })
      }
    }
  },
  enhanceApp({ app, router }) {
    if (inBrowser) attachAnalytics(router, () => window.__wikiAnalytics, nextTick)

    app.component('AnalyticsConsent', AnalyticsConsent)
    app.component('AnimationPlayer', AnimationPlayer)
    app.component('flashcards', Flashcards)
    app.component('workbook', Workbook)
    app.component('LearnedCards', LearnedCards)
    app.component('StudyDemo', StudyDemo)
    app.component('WikiProgress', WikiProgress)
  }
}
