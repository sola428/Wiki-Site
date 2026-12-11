import fs from 'node:fs'
import path from 'node:path'
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { fileURLToPath } from 'node:url'
import { createRunLog, makeRedactor } from '../scripts/logging.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
function fixture() {
  const parent = path.join(root, '.local')
  fs.mkdirSync(parent, { recursive: true })
  const directory = fs.mkdtempSync(path.join(parent, 'logging-test-'))
  return { directory, clean() {
    const resolved = fs.realpathSync(directory)
    assert.ok(resolved.startsWith(fs.realpathSync(parent) + path.sep))
    fs.rmSync(resolved, { recursive: true, force: true })
  } }
}

test('logs preserve Unicode and redact secrets even across output chunks', () => {
  const temp = fixture()
  try {
    const secret = 'a-private-runtime-value'
    const log = createRunLog('build', ['--token=' + secret], { root: temp.directory, env: { GH_TOKEN: secret } })
    const bytes = Buffer.from('確認: ' + secret + '\n')
    log.write('stdout', bytes.subarray(0, 2))
    log.write('stdout', bytes.subarray(2, 12))
    log.write('stdout', bytes.subarray(12))
    log.write('stderr', 'failure ghp_exampleToken123\n')
    log.finish(1)
    const text = fs.readFileSync(log.path, 'utf8')
    assert.match(text, /確認: \[REDACTED\]/)
    assert.doesNotMatch(text, /a-private-runtime-value|ghp_exampleToken123/)
    const info = JSON.parse(fs.readFileSync(log.path.replace(/\.log$/, '.json'), 'utf8'))
    assert.equal(info.status, 'failure')
    assert.equal(info.exit_code, 1)
    assert.deepEqual(info.args, ['--token=[REDACTED]'])
    assert.equal(info.env, undefined)
    assert.match(fs.readFileSync(path.join(temp.directory, '運用Wiki/logs/最新実行.md'), 'utf8'), /結果: 失敗 \/ 終了コード: 1/)
    assert.equal(fs.readFileSync(path.join(temp.directory, '運用Wiki/logs/index.jsonl'), 'utf8').trim().split('\n').length, 1)
    log.finish(0)
    assert.equal(JSON.parse(fs.readFileSync(log.path.replace(/\.log$/, '.json'), 'utf8')).exit_code, 1)
  } finally { temp.clean() }
})

test('CI does not create the local-only Wiki or logs', () => {
  const temp = fixture()
  try {
    assert.equal(createRunLog('build', [], { root: temp.directory, env: { GITHUB_ACTIONS: 'true' } }), null)
    assert.equal(fs.existsSync(path.join(temp.directory, '運用Wiki')), false)
  } finally { temp.clean() }
})

test('interruption and fresh status snapshots are recorded without copying stale reports', () => {
  const temp = fixture()
  try {
    fs.mkdirSync(path.join(temp.directory, '.local'))
    const checked = new Date()
    fs.writeFileSync(path.join(temp.directory, '.local/sync-status.json'), JSON.stringify({ checked_at: checked.toISOString() }))
    const fresh = createRunLog('status', [], { root: temp.directory, env: {}, startedAt: new Date(checked.getTime() - 1000) })
    fresh.markSignal('SIGINT'); fresh.finish(0)
    const info = JSON.parse(fs.readFileSync(fresh.path.replace(/\.log$/, '.json'), 'utf8'))
    assert.equal(info.status, 'interrupted')
    assert.ok(info.status_snapshot)
    assert.ok(fs.existsSync(path.join(temp.directory, '運用Wiki', info.status_snapshot)))
    const later = createRunLog('status', [], { root: temp.directory, env: {}, startedAt: new Date(checked.getTime() + 1000) })
    later.finish(1)
    assert.equal(JSON.parse(fs.readFileSync(later.path.replace(/\.log$/, '.json'), 'utf8')).status_snapshot, undefined)
  } finally { temp.clean() }
})

test('redaction covers authorization and URL credentials', () => {
  const redact = makeRedactor({})
  assert.equal(redact('Bearer abc.def https://user:password@example.com/path github_pat_example_123'), 'Bearer [REDACTED] https://[REDACTED]@example.com/path [REDACTED]')
  const privateKey = makeRedactor({ PRIVATE_KEY: '-----BEGIN KEY-----\nprivate-material-123\n-----END KEY-----' })
  assert.equal(privateKey('private-material-123'), '[REDACTED]')
})
