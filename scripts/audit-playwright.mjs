#!/usr/bin/env node
/**
 * Playwright E2E + Responsive Visual Audit for clashtizir.homes:
 * - Spins up a temporary static HTTP server on an ephemeral TCP port (0)
 * - Verifies desktop (1440x900) and mobile (390x844) layouts across key routes
 * - Asserts 0 console/page errors, 0 horizontal overflow on mobile, all visible images loaded,
 *   and interactive decision tools + Pagefind search work smoothly.
 */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { chromium } from 'playwright-core'

const DIST = path.resolve('docs/.vitepress/dist')

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.wasm': 'application/wasm',
  '.pf_fragment': 'application/octet-stream',
  '.pf_index': 'application/octet-stream',
  '.pf_meta': 'application/octet-stream',
  '.pagefind': 'application/octet-stream',
}

function startStaticServer() {
  return new Promise((resolve) => {
    const server = http.createServer((req, res) => {
      const cleanUrl = decodeURIComponent((req.url || '/').split('?')[0])
      let filePath = path.join(DIST, cleanUrl)
      if (fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) {
        filePath = path.join(filePath, 'index.html')
      }
      if (!fs.existsSync(filePath)) {
        filePath = path.join(DIST, '404.html')
        res.statusCode = 404
      }
      const ext = path.extname(filePath).toLowerCase()
      res.setHeader('Content-Type', MIME[ext] || 'application/octet-stream')
      fs.createReadStream(filePath).pipe(res)
    })
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address()
      resolve({ server, port: addr.port })
    })
  })
}

const ROUTES = [
  '/',
  '/brands/guangsuyun/',
  '/brands/worryfree/',
  '/brands/breezenet/',
  '/brands/',
  '/rankings/',
  '/benchmarks/',
  '/compare/',
  '/compare/guangsuyun-vs-flycat/',
  '/compare/clash-verge-vs-flclash/',
  '/tools/plan-matcher/',
  '/tools/compare/',
  '/tools/traffic-calculator/',
  '/clients/',
  '/ai/short-drama/',
  '/search/',
]

const CHROME_CANDIDATES = [
  process.env.CHROME_PATH,
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Chromium.app/Contents/MacOS/Chromium',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium-browser',
].filter(Boolean)

const executablePath = CHROME_CANDIDATES.find((p) => fs.existsSync(p))
if (!executablePath) {
  console.error('[audit:e2e] No Chrome/Chromium binary found. Set CHROME_PATH env var.')
  process.exit(1)
}

const { server, port } = await startStaticServer()
const baseUrl = `http://127.0.0.1:${port}`
const browser = await chromium.launch({ executablePath, headless: true })
const errors = []

try {
  for (const vp of [
    { name: 'desktop', width: 1440, height: 900 },
    { name: 'mobile', width: 390, height: 844 },
  ]) {
    const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height } })
    const page = await ctx.newPage()
    page.on('pageerror', (e) => errors.push(`[PAGEERROR ${vp.name}] ${e.message}`))
    page.on('console', (m) => {
      if (m.type() === 'error') errors.push(`[CONSOLE ${vp.name}] ${m.text()}`)
    })

    for (const route of ROUTES) {
      const resp = await page.goto(`${baseUrl}${route}`, { waitUntil: 'networkidle' })
      if (!resp || resp.status() !== 200) {
        errors.push(`[HTTP ${vp.name}] ${route} returned ${resp ? resp.status() : 'null'}`)
        continue
      }
      const metrics = await page.evaluate(() => {
        const overflow = document.documentElement.scrollWidth - document.documentElement.clientWidth
        const imgs = Array.from(document.querySelectorAll('main img'))
        const brokenImgs = imgs.filter((img) => img.complete && img.naturalWidth === 0).map((i) => i.getAttribute('src'))
        const h1 = document.querySelector('h1')?.textContent?.trim() || ''
        return { overflow, imgCount: imgs.length, brokenImgs, h1 }
      })
      if (metrics.overflow > 2) {
        errors.push(`[OVERFLOW ${vp.name}] ${route} horizontal overflow = ${metrics.overflow}px`)
      }
      if (metrics.brokenImgs.length > 0) {
        errors.push(`[BROKEN_IMG ${vp.name}] ${route}: ${metrics.brokenImgs.join(', ')}`)
      }
      if (!metrics.h1) {
        errors.push(`[NO_H1 ${vp.name}] ${route} missing visible <h1>`)
      }
    }

    // Functional interactive test on /search/ with Pagefind + Clickable Top Nav
    if (vp.name === 'desktop') {
      await page.goto(`${baseUrl}/`, { waitUntil: 'networkidle' })
      const navCount = await page.locator('header a.ct-nav-link').count()
      if (navCount !== 7) {
        errors.push(`[NAV_E2E] Expected 7 clickable top-level nav links (a.ct-nav-link), got ${navCount}`)
      } else {
        await page.locator('header a.ct-nav-link').first().click()
        await page.waitForLoadState('networkidle')
        if (!page.url().includes('/rankings/')) {
          errors.push(`[NAV_E2E] Clicking first top nav link did not navigate to /rankings/, got ${page.url()}`)
        }
      }
      await page.goto(`${baseUrl}/search/`, { waitUntil: 'networkidle' })
      await page.fill('input[type="search"]', '光速云')
      await page.waitForTimeout(600)
      const hitCount = await page.locator('main a.ct-card').count()
      if (hitCount < 1) {
        errors.push('[PAGEFIND_E2E] Searching "光速云" on /search/ returned 0 results')
      }
      // Functional interactive test on /tools/plan-matcher/
      await page.goto(`${baseUrl}/tools/plan-matcher/`, { waitUntil: 'networkidle' })
      const planRows = await page.locator('main table tbody tr').count()
      if (planRows < 5) {
        errors.push(`[PLAN_MATCHER_E2E] Expected >=5 matched rows, got ${planRows}`)
      }
    }
    await ctx.close()
  }
} finally {
  await browser.close()
  server.close()
}

if (errors.length > 0) {
  console.error('[audit:e2e] FAILED:')
  for (const e of errors) console.error('  -', e)
  process.exit(1)
}
console.log(`[audit:e2e] PASS (${ROUTES.length} routes × 2 viewports on ephemeral port ${port}, 0 console errors, 0 mobile overflow, Pagefind & PlanMatcher verified).`)
