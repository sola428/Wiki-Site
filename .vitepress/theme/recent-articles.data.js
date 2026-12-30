import { readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const manifest = new URL('../../sync-manifest.json', import.meta.url)
export default {
  watch: [fileURLToPath(manifest)],
  load() {
    const { recent_articles = [] } = JSON.parse(readFileSync(manifest, 'utf8'))
    return recent_articles.slice(0, 5)
  }
}
