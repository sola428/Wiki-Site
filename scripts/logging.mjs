import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { StringDecoder } from 'node:string_decoder'
import { randomUUID } from 'node:crypto'

const ROOT = fileURLToPath(new URL('../', import.meta.url))

export function makeRedactor(env = process.env) {
  const values = Object.entries(env).filter(([key, value]) =>
    /TOKEN|SECRET|PASSWORD|PASSWD|API[_-]?KEY|PRIVATE[_-]?KEY|CREDENTIAL/i.test(key)
    && typeof value === 'string' && value.length >= 6
  ).flatMap(([, value]) => [value, ...value.split(/\r?\n/).filter(line => line.length >= 6)])
    .sort((a, b) => b.length - a.length)
  return text => {
    let safe = String(text)
    for (const value of values) safe = safe.split(value).join('[REDACTED]')
    return safe
      .replace(/\b(?:github_pat_|gh[pousr]_)[A-Za-z0-9_]+\b/g, '[REDACTED]')
      .replace(/\b(Bearer|Basic)\s+[A-Za-z0-9+/_=.-]+/gi, '$1 [REDACTED]')
      .replace(/(https?:\/\/)[^/\s:@]+:[^/\s@]+@/gi, '$1[REDACTED]@')
      .replace(/\u001b\[[0-?]*[ -/]*[@-~]/g, '')
  }
}

export function createRunLog(command, args = [], {
  root = ROOT, env = process.env, startedAt = new Date()
} = {}) {
  // GitHub Actions keeps its own logs. Local notes never enter its build artifact.
  if (env.GITHUB_ACTIONS === 'true' || env.CI === 'true' || env.CI === '1') return null
  const redact = makeRedactor(env)
  const wiki = path.join(root, '運用Wiki'), logs = path.join(wiki, 'logs')
  const day = startedAt.toLocaleDateString('sv-SE', { timeZone: 'Asia/Tokyo' })
  const id = startedAt.toISOString().replace(/[:.]/g, '-') + '-' + command.replace(/[^a-z0-9-]/gi, '_') + '-' + randomUUID().slice(0, 8)
  const directory = path.join(logs, day)
  fs.mkdirSync(directory, { recursive: true })
  const textFile = path.join(directory, id + '.log'), infoFile = path.join(directory, id + '.json')
  const record = {
    id, command, args: args.map(redact), started_at: startedAt.toISOString(), finished_at: null,
    status: 'running', exit_code: null, signal: null,
    log_file: path.relative(wiki, textFile).split(path.sep).join('/')
  }
  const writeInfo = () => fs.writeFileSync(infoFile, redact(JSON.stringify(record, null, 2)) + '\n')
  writeInfo()
  const fd = fs.openSync(textFile, 'wx')
  const channels = new Map()
  let finished = false
  const line = (channel, text) => fs.writeSync(fd, `[${channel}] ${redact(text)}\n`)
  const logger = {
    path: textFile,
    write(channel, chunk, encoding = 'utf8') {
      if (finished) return
      if (!channels.has(channel)) channels.set(channel, { decoder: new StringDecoder('utf8'), pending: '' })
      const state = channels.get(channel)
      const bytes = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk, encoding)
      state.pending += state.decoder.write(bytes)
      const lines = state.pending.split(/\r\n|\n|\r/)
      state.pending = lines.pop()
      for (const text of lines) line(channel, text)
    },
    note(text) { if (!finished) line('event', text) },
    markSignal(signal) { record.signal = signal },
    finish(exitCode = 0, signal = record.signal) {
      if (finished) return
      for (const [channel, state] of channels) {
        state.pending += state.decoder.end()
        if (state.pending) line(channel, state.pending)
      }
      record.finished_at = new Date().toISOString()
      record.duration_ms = Math.max(0, Date.parse(record.finished_at) - startedAt.getTime())
      record.exit_code = exitCode
      record.signal = signal
      record.status = signal ? 'interrupted' : exitCode === 0 ? 'success' : 'failure'
      if (command === 'status') {
        const latest = path.join(root, '.local', 'sync-status.json')
        try {
          const snapshot = JSON.parse(fs.readFileSync(latest, 'utf8'))
          if (Date.parse(snapshot.checked_at) >= startedAt.getTime()) {
            const snapshotFile = path.join(directory, id + '.status.json')
            fs.writeFileSync(snapshotFile, redact(JSON.stringify(snapshot, null, 2)) + '\n')
            record.status_snapshot = path.relative(wiki, snapshotFile).split(path.sep).join('/')
          }
        } catch (error) { if (error.code !== 'ENOENT') line('event', '状態レポートの履歴コピーを作れませんでした') }
      }
      line('event', `${record.status}; exit=${exitCode}; signal=${signal || 'none'}`)
      fs.closeSync(fd)
      finished = true
      writeInfo()
      const summary = redact(JSON.stringify(record)) + '\n'
      fs.appendFileSync(path.join(logs, 'index.jsonl'), summary)
      fs.writeFileSync(path.join(logs, 'latest.json'), summary)
      const logLink = path.relative(logs, textFile).split(path.sep).join('/')
      const infoLink = path.relative(logs, infoFile).split(path.sep).join('/')
      const label = { success: '成功', failure: '失敗', interrupted: '中断' }[record.status]
      const latest = [
        '# 最新の実行ログ', '', `コマンド: ${redact(command).replace(/[\r\n`]/g, ' ')}`,
        `開始: ${record.started_at}`, `終了: ${record.finished_at}`, `結果: ${label} / 終了コード: ${exitCode}`, '',
        `- [出力ログ](./${logLink})`, `- [実行情報](./${infoLink})`
      ]
      if (record.status_snapshot) latest.push(`- [この回の同期状態](./${record.status_snapshot.replace(/^logs\//, '')})`)
      fs.writeFileSync(path.join(logs, '最新実行.md'), redact(latest.join('\n')) + '\n')
    }
  }
  logger.note(`start ${command}; ${record.started_at}`)
  return logger
}

export function startLogging(command, args = []) {
  const logger = createRunLog(command, args)
  if (!logger) return null
  const originalError = process.stderr.write.bind(process.stderr)
  let warned = false
  const warn = () => {
    if (!warned) { warned = true; originalError('運用ログへの書き込みに失敗しました。処理は続けます。\n') }
  }
  for (const channel of ['stdout', 'stderr']) {
    const stream = process[channel], original = stream.write.bind(stream)
    stream.write = function (chunk, encoding, callback) {
      try { logger.write(channel, chunk, typeof encoding === 'string' ? encoding : 'utf8') } catch { warn() }
      return original(chunk, encoding, callback)
    }
  }
  process.once('uncaughtExceptionMonitor', error => { try { logger.note(error.stack || error.message) } catch { warn() } })
  process.once('exit', code => { try { logger.finish(code) } catch { warn() } })
  console.log('運用ログ: ' + logger.path)
  return logger
}
