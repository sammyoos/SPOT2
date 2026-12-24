// Checks the production build against the limits in openspec (app-loading).
// Run `npm run test:perf`. Needs desktop Chrome; set CHROME_PATH if it is not
// in a standard location.
import { spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { mkdtemp, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { preview } from 'vite'

const LOAD_LIMIT_MS = Number(process.env.PERF_LOAD_LIMIT_MS ?? 900)
const UPDATE_LIMIT_MS = Number(process.env.PERF_UPDATE_LIMIT_MS ?? 100)
const LOADS = 10
const UPDATE_ROUNDS = 5
const STEP_TIMEOUT_MS = 15_000
// Broadband profile: 25 Mbps down, 5 Mbps up, 40 ms latency.
const BROADBAND = {
  offline: false,
  latency: 40,
  downloadThroughput: 25e6 / 8,
  uploadThroughput: 5e6 / 8,
}

const chromePath = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
].find((path) => path && existsSync(path))
if (!chromePath) throw new Error('Chrome not found. Set CHROME_PATH.')

function withTimeout(promise, what) {
  let timer
  const timeout = new Promise((_, reject) => {
    timer = setTimeout(
      () => reject(new Error(`Timed out: ${what}`)),
      STEP_TIMEOUT_MS,
    )
  })
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer))
}

function startChrome(profile) {
  const chrome = spawn(
    chromePath,
    [
      '--headless=new',
      '--remote-debugging-port=0',
      '--no-first-run',
      `--user-data-dir=${profile}`,
      'about:blank',
    ],
    { stdio: ['ignore', 'ignore', 'pipe'] },
  )
  const port = new Promise((resolve, reject) => {
    let output = ''
    chrome.once('error', reject)
    chrome.stderr.on('data', (chunk) => {
      output += chunk
      const match = output.match(/DevTools listening on ws:\/\/[^:]+:(\d+)/)
      if (match) resolve(match[1])
    })
  })
  return { chrome, port: withTimeout(port, 'starting Chrome') }
}

async function connect(port) {
  const targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json()
  const page = targets.find(({ type }) => type === 'page')
  const socket = new WebSocket(page.webSocketDebuggerUrl)
  await withTimeout(
    new Promise((resolve) => socket.addEventListener('open', resolve)),
    'connecting to Chrome',
  )

  let nextId = 0
  const pending = new Map()
  socket.addEventListener('message', ({ data }) => {
    const message = JSON.parse(data)
    pending.get(message.id)?.(message)
    pending.delete(message.id)
  })

  return async (method, params = {}) => {
    const id = ++nextId
    const reply = new Promise((resolve) => pending.set(id, resolve))
    socket.send(JSON.stringify({ id, method, params }))
    const { result, error } = await withTimeout(reply, method)
    if (error) throw new Error(`${method}: ${error.message}`)
    if (result.exceptionDetails) {
      const { exception, text } = result.exceptionDetails
      throw new Error(exception?.description ?? text)
    }
    return result
  }
}

// Runs in the page. Times each change until the browser has painted it.
async function measureUpdates(rounds) {
  const status = () => document.querySelector('.summary').textContent
  const painted = () =>
    new Promise((resolve) => {
      requestAnimationFrame(() => {
        const { port1, port2 } = new MessageChannel()
        port1.onmessage = resolve
        port2.postMessage(null)
      })
    })
  const click = (selector, label) => () => {
    const target = [...document.querySelectorAll(selector)].find((element) =>
      element.textContent.startsWith(label),
    )
    if (!target) throw new Error(`Nothing to click for ${label}`)
    target.click()
  }
  const filter = (legend, option) => () => {
    const group = [...document.querySelectorAll('.segmented')].find(
      (element) => element.querySelector('legend').textContent === legend,
    )
    const buttons = [...group.querySelectorAll('button')]
    buttons.find((element) => element.textContent === option).click()
  }
  const pack = (name) => click('dialog label', name)
  const choose = (name) => click('.choices button', name)
  const reset = click('.link-button', 'Reset all')
  const steps = [
    filter('Ingredients', '3'),
    filter('Effects', '3'),
    filter('Kind', 'Beneficial'),
    choose('Wheat'),
    reset,
    pack('Base Skyrim'),
    reset,
    // Every Creation on: the largest recipe list.
    pack('Fishing'),
    pack('Rare Curios'),
    pack('Saints & Seducers'),
    filter('Ingredients', '3'),
    choose('Wheat'),
    reset,
  ]

  const times = []
  for (let round = 0; round < rounds; round += 1) {
    for (const [index, step] of steps.entries()) {
      const before = status()
      const start = performance.now()
      step()
      await painted()
      times.push(performance.now() - start)
      if (status() === before) throw new Error(`Step ${index} changed nothing`)
    }
  }
  return times
}

function report(label, times, limit) {
  const mean = times.reduce((sum, time) => sum + time, 0) / times.length
  const ok = mean <= limit
  console.info(
    `${ok ? 'PASS' : 'FAIL'} ${label}: mean ${mean.toFixed(0)} ms, max ${Math.max(...times).toFixed(0)} ms, limit ${limit} ms (${times.length} samples)`,
  )
  return ok
}

const profile = await mkdtemp(join(tmpdir(), 'spot2-perf-'))
const server = await preview({
  root: fileURLToPath(new URL('..', import.meta.url)),
  preview: { host: '127.0.0.1', port: 0 },
})
const { chrome, port } = startChrome(profile)

try {
  const url = `http://127.0.0.1:${server.httpServer.address().port}/SPOT2/`
  const send = await connect(await port)
  const evaluate = async (expression) =>
    (await send('Runtime.evaluate', {
      expression,
      awaitPromise: true,
      returnByValue: true,
    })).result.value

  await send('Page.enable')
  await send('Network.enable')
  await send('Network.setCacheDisabled', { cacheDisabled: true })
  await send('Network.emulateNetworkConditions', BROADBAND)
  await send('Page.addScriptToEvaluateOnNewDocument', {
    source: `window.firstRecipes = new Promise((resolve) => {
      new MutationObserver((_, observer) => {
        if (!document.querySelector('.recipe')) return
        observer.disconnect()
        requestAnimationFrame(() => resolve(performance.now()))
      }).observe(document, { childList: true, subtree: true })
    })`,
  })

  const loadTimes = []
  for (let load = 0; load < LOADS; load += 1) {
    await send('Page.navigate', { url })
    loadTimes.push(await evaluate('window.firstRecipes'))
  }
  const updateTimes = await evaluate(`(${measureUpdates})(${UPDATE_ROUNDS})`)

  const loadOk = report('Page load', loadTimes, LOAD_LIMIT_MS)
  const updateOk = report('Search update', updateTimes, UPDATE_LIMIT_MS)
  if (!loadOk || !updateOk) process.exitCode = 1
} finally {
  const exited = new Promise((resolve) => chrome.once('exit', resolve))
  if (chrome.exitCode === null && chrome.kill()) await exited
  await server.close()
  await rm(profile, { recursive: true, force: true, maxRetries: 5, retryDelay: 100 })
}
