// These site-owned pages are published separately from learning articles.
export const isSiteInfoPage = file => file === 'privacy.md' || file === 'terms.md' || file === 'updates.md' || file === 'introduction.md'
export const isArticlePage = file => file.endsWith('.md') && file !== 'index.md' && !isSiteInfoPage(file)
