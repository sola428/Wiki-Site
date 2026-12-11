import { readdirSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { spawn } from 'node:child_process'
import path from 'node:path'
import { startLogging } from './logging.mjs'

const root = fileURLToPath(new URL('../', import.meta.url))
const args = process.argv.slice(2), logger = startLogging('test', args)
const files = readdirSync(path.join(root, 'tests')).filter(name => name.endsWith('.test.mjs')).sort()
const child = spawn(process.execPath, ['--test', ...args, ...files.map(name => path.join('tests', name))], {
  cwd: root, stdio: ['inherit', 'pipe', 'pipe'], windowsHide: true
})
child.stdout.on('data', data => process.stdout.write(data))
child.stderr.on('data', data => process.stderr.write(data))
child.once('error', error => { console.error(error.message); process.exitCode = 1 })
child.once('exit', (code, signal) => {
  if (signal) logger?.markSignal(signal)
  process.exitCode = code ?? 1
})
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => { logger?.markSignal(signal); child.kill(signal) })
