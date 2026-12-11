import { test } from 'node:test'
import assert from 'node:assert/strict'
import { collectStatus, renderStatus } from '../scripts/status.mjs'

const sourceSha = 'a'.repeat(40), siteSha = 'b'.repeat(40), oldSha = 'c'.repeat(40)
const stateFile = revision => ({ encoding: 'base64', content: Buffer.from(JSON.stringify({ repository: 'sw428/wiki', revision })).toString('base64') })
function cloudflareCheck(overrides = {}) {
  return {
    id: 100, name: 'Cloudflare Pages', app: { slug: 'cloudflare-workers-and-pages' },
    head_sha: siteSha, status: 'completed', conclusion: 'success',
    details_url: 'https://dash.cloudflare.com/example', ...overrides
  }
}
function fixture({ revision = sourceSha, fail = false, deployment = 'success', notice = false, checks = null } = {}) {
  const calls = []
  const run = { id: 123, event: 'push', status: 'completed', conclusion: 'success', created_at: '2026-11-11T00:00:00Z' }
  const request = async endpoint => {
    calls.push(endpoint)
    if (fail && endpoint.includes('/commits/main')) throw new Error('通信失敗')
    if (endpoint === 'repos/sw428/wiki/commits/main') return { sha: sourceSha }
    if (endpoint === 'repos/sw428/Wiki-Site/commits/main') return { sha: siteSha }
    if (endpoint.startsWith('repos/sw428/Wiki-Site/contents/source-state.json')) return stateFile(revision)
    if (endpoint.includes('/contents/.github/workflows/notify-site.yml')) return null
    if (endpoint.includes('/check-runs?')) return { check_runs: checks ?? [cloudflareCheck({ conclusion: deployment })] }
    if (endpoint.includes('event=repository_dispatch')) return { workflow_runs: notice ? [{ ...run, event: 'repository_dispatch' }] : [] }
    if (endpoint.startsWith('repos/sw428/wiki/actions/runs?')) return { workflow_runs: [] }
    if (endpoint.includes('/actions/workflows/pages.yml/runs?')) return { workflow_runs: [run] }
    throw new Error('Unexpected endpoint: ' + endpoint)
  }
  return { request, calls }
}

test('matching source records do not become evidence of automatic push notification', async () => {
  const { request, calls } = fixture()
  const report = await collectStatus({ request, localHead: siteSha })
  assert.equal(report.sync_comparison, 'match')
  assert.equal(report.local_comparison, 'match')
  assert.equal(report.notification_file, 'missing')
  assert.equal(report.notice_run, null)
  assert.equal(report.source_push_runs.length, 0)
  assert.equal(report.cloudflare_deployment.conclusion, 'success')
  assert(calls.includes(`repos/sw428/Wiki-Site/contents/source-state.json?ref=${siteSha}`))
  assert(calls.some(endpoint => endpoint.includes(`head_sha=${sourceSha}&event=push`)))
  assert.match(renderStatus(report), /動作証明にはなりません/)
})

test('a stale synchronization and a failed deployment remain visible independently', async () => {
  const report = await collectStatus({ request: fixture({ revision: oldSha, deployment: 'failure', notice: true }).request })
  assert.equal(report.sync_comparison, 'different')
  assert.equal(report.cloudflare_deployment.conclusion, 'failure')
  assert.equal(report.notice_run.event, 'repository_dispatch')
  assert.match(renderStatus(report), /原本とサイトの同期版 \| 別の版/)
  assert.match(renderStatus(report), /Cloudflare（最新サイトコミット） \| failure/)
})

test('network failure is unknown, not an outdated or matching synchronization', async () => {
  const report = await collectStatus({ request: fixture({ fail: true }).request })
  assert.equal(report.sync_comparison, 'unknown')
  assert.equal(report.notification_file, 'unknown')
  assert.equal(report.source_push_runs_available, false)
  assert.equal(report.errors.length, 2)
  assert.match(renderStatus(report), /原本とサイトの同期版 \| 未確認/)
})

test('malformed provenance cannot report a match', async () => {
  const base = fixture().request
  const report = await collectStatus({ request: async (endpoint, options) => endpoint.includes('/contents/source-state.json')
    ? { encoding: 'base64', content: Buffer.from('{broken').toString('base64') } : base(endpoint, options) })
  assert.equal(report.sync_comparison, 'unknown')
  assert.equal(report.errors[0].label, 'サイトの同期記録')
})

test('an inaccessible notification file is unknown rather than missing', async () => {
  const base = fixture().request
  const report = await collectStatus({ request: async (endpoint, options) => {
    if (endpoint.includes('/contents/.github/workflows/notify-site.yml')) throw new Error('HTTP 403')
    return base(endpoint, options)
  } })
  assert.equal(report.notification_file, 'unknown')
  assert.equal(report.sync_comparison, 'match')
  assert.equal(report.errors[0].label, '標準通知YAML')
})

test('a successful sync without a Cloudflare check is not a successful deployment', async () => {
  const { request, calls } = fixture({ checks: [] })
  const report = await collectStatus({ request })
  assert.equal(report.site_run.conclusion, 'success')
  assert.equal(report.sync_comparison, 'match')
  assert.equal(report.cloudflare_deployment, null)
  assert.equal(report.cloudflare_checks_available, true)
  assert.match(renderStatus(report), /Cloudflare（最新サイトコミット） \| チェック記録なし/)
  assert(calls.some(endpoint => endpoint.includes('/commits/' + siteSha + '/check-runs?')))
  assert(!calls.some(endpoint => endpoint.includes('/jobs?')))
})

test('old commits and checks from another app cannot report a Cloudflare success', async () => {
  const checks = [
    cloudflareCheck({ id: 200, head_sha: oldSha }),
    cloudflareCheck({ id: 300, app: { slug: 'another-app' } }),
    cloudflareCheck({ id: 400, name: 'another-check' })
  ]
  const report = await collectStatus({ request: fixture({ checks }).request })
  assert.equal(report.cloudflare_deployment, null)
})

test('a newer failed Cloudflare retry wins over an older successful check', async () => {
  const checks = [cloudflareCheck(), cloudflareCheck({ id: 200, conclusion: 'failure' })]
  const report = await collectStatus({ request: fixture({ checks }).request })
  assert.equal(report.cloudflare_deployment.conclusion, 'failure')
  assert.equal(report.site_run.conclusion, 'success')
  assert.match(renderStatus(report), /Cloudflare（最新サイトコミット） \| failure/)
})

for (const [status, conclusion, label] of [
  ['queued', null, '待機中'], ['in_progress', null, '処理中'],
  ['completed', 'cancelled', 'cancelled'], ['completed', 'skipped', 'skipped'],
  ['completed', null, '結果不明']
]) {
  test('Cloudflare ' + status + '/' + conclusion + ' remains distinct from success', async () => {
    const report = await collectStatus({ request: fixture({ checks: [cloudflareCheck({ status, conclusion })] }).request })
    assert.match(renderStatus(report), new RegExp('Cloudflare（最新サイトコミット） \\| ' + label))
  })
}

test('Cloudflare API access failure remains unknown while sync results stay available', async () => {
  const base = fixture().request
  const report = await collectStatus({ request: async (endpoint, options) => {
    if (endpoint.includes('/check-runs?')) throw new Error('HTTP 403')
    return base(endpoint, options)
  } })
  assert.equal(report.sync_comparison, 'match')
  assert.equal(report.cloudflare_deployment, null)
  assert.equal(report.cloudflare_checks_available, false)
  assert.match(renderStatus(report), /Cloudflare（最新サイトコミット） \| 未確認/)
  assert.equal(report.errors[0].label, 'Cloudflareのデプロイ結果')
})

test('malformed Cloudflare responses cannot become an empty or successful result', async () => {
  const base = fixture().request
  const report = await collectStatus({ request: (endpoint, options) => endpoint.includes('/check-runs?')
    ? {} : base(endpoint, options) })
  assert.equal(report.cloudflare_checks_available, false)
  assert.equal(report.cloudflare_deployment, null)
  assert.match(renderStatus(report), /取得形式が不正/)
})
