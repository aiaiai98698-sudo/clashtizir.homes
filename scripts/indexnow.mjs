#!/usr/bin/env node
/**
 * Safe IndexNow submission helper for clashtizir.homes (V6.0 Section 20).
 * - Defaults to --dry-run (NO external network call unless --submit AND INDEXNOW_KEY are explicitly set)
 * - Supports incremental changed-URL submission via --urls=/path1/,/path2/ (recommended over full-site blast)
 * - Validates host ownership, deduplicates URLs, and checks local key file presence before submit
 */
import fs from 'node:fs'
import path from 'node:path'

const INDEXABLE = process.env.INDEXABLE !== 'false'
const SITE_HOST = 'clashtizir.homes'
const SITE_ORIGIN = `https://${SITE_HOST}`
const DIST_DIR = path.resolve('docs/.vitepress/dist')
const SITEMAP_PATH = path.join(DIST_DIR, 'sitemap.xml')

const args = process.argv.slice(2)
const shouldSubmit = args.includes('--submit') && !args.includes('--dry-run')
const urlsArg = args.find((a) => a.startsWith('--urls='))

if (!INDEXABLE) {
  console.log('[indexnow] INDEXABLE=false; aborting IndexNow submission to protect staging/preview build.')
  process.exit(0)
}

if (!fs.existsSync(SITEMAP_PATH)) {
  console.error('[indexnow] sitemap.xml not found. Run `npm run build` first.')
  process.exit(1)
}

let rawUrls = []
if (urlsArg) {
  rawUrls = urlsArg
    .slice('--urls='.length)
    .split(',')
    .map((u) => u.trim())
    .filter(Boolean)
    .map((u) => (u.startsWith('http') ? u : `${SITE_ORIGIN}${u.startsWith('/') ? u : '/' + u}`))
} else {
  const xml = fs.readFileSync(SITEMAP_PATH, 'utf-8')
  rawUrls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
}

// Validate host ownership & deduplicate
const uniqueUrls = Array.from(
  new Set(
    rawUrls.filter((u) => {
      try {
        const parsed = new URL(u)
        return parsed.protocol === 'https:' && parsed.host === SITE_HOST
      } catch {
        return false
      }
    })
  )
)

const key = process.env.INDEXNOW_KEY || ''
const keyFilePath = key ? path.join(DIST_DIR, `${key}.txt`) : ''

const payload = {
  host: SITE_HOST,
  key: key || '<SET_INDEXNOW_KEY_ENV>',
  keyLocation: `${SITE_ORIGIN}/${key || '<KEY>'}.txt`,
  urlList: uniqueUrls,
}

if (!shouldSubmit) {
  console.log(
    `[indexnow] DRY-RUN mode (${urlsArg ? 'incremental' : 'sitemap'}): prepared ${uniqueUrls.length} unique URLs for ${SITE_HOST}.`
  )
  console.log('[indexnow] Sample URLs:', uniqueUrls.slice(0, 5))
  console.log(
    '[indexnow] Production usage: place <KEY>.txt in docs/public/, deploy, then run `INDEXNOW_KEY=<KEY> node scripts/indexnow.mjs --submit --urls=/updated-path/`.'
  )
  process.exit(0)
}

if (!key) {
  console.error('[indexnow] Missing INDEXNOW_KEY environment variable.')
  process.exit(1)
}

if (!fs.existsSync(keyFilePath)) {
  console.error(`[indexnow] Missing public key file in dist: ${key}.txt (place it in docs/public/ and rebuild before submitting).`)
  process.exit(1)
}

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify(payload),
})
console.log(`[indexnow] HTTP ${res.status} (${uniqueUrls.length} URLs submitted)`)
if (!res.ok) process.exit(1)
