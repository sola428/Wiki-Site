// Only these two root-level documents can be published as site policies.
export const isPolicyPage = file => file === 'privacy.md' || file === 'terms.md'
export const isArticlePage = file => file.endsWith('.md') && file !== 'index.md' && !isPolicyPage(file)
