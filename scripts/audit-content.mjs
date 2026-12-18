#!/usr/bin/env node
/**
 * Content & Repo Hygiene Audit for clashtizir.homes:
 * - 0 machine-local absolute paths (/Users/...) anywhere in repo
 * - 0 bare URLs adjacent to CJK punctuation
 * - 0 leaked raw English internal status enums in user-facing markdown
 * - 0 raw ISO T00:00:00.000Z dates
 * - Verifies all 34 brand affiliate URLs exist in data store
 */
import fs from 'node:fs'
import path from 'node:path'

const ROOTS = ['docs', 'scripts', 'README.md', 'package.json']
const errors = []

function walk(target, out = []) {
  if (!fs.existsSync(target)) return out
  const st = fs.statSync(target)
  if (st.isFile()) {
    out.push(target)
    return out
  }
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    if (['node_modules', 'dist', 'cache', '.vitepress'].includes(entry.name)) {
      if (entry.name === '.vitepress') {
        for (const sub of ['config.mts', 'theme', 'data']) {
          walk(path.join(target, entry.name, sub), out)
        }
      }
      continue
    }
    walk(path.join(target, entry.name), out)
  }
  return out
}

const files = ROOTS.flatMap((r) => walk(r))
let mdCount = 0

for (const file of files) {
  if (!/\.(md|ts|mts|mjs|vue|css|json|txt)$/i.test(file) && !file.endsWith('README.md')) continue
  const text = fs.readFileSync(file, 'utf-8')

  if (/\/Users\/[a-zA-Z0-9._-]+/.test(text) && file !== 'scripts/audit-content.mjs') {
    errors.push(`[LOCAL_PATH] ${file} contains a machine-local /Users/ path`)
  }
  if (/T00:00:00(?:\.000)?Z/.test(text) && file !== 'scripts/audit-content.mjs') {
    errors.push(`[RAW_ISO_DATE] ${file} contains raw T00:00:00Z timestamp`)
  }

  if (file.endsWith('.md') && file.startsWith('docs/')) {
    mdCount++
    // Check bare URL adjacent to CJK punctuation (outside backticks/parens)
    const stripped = text.replace(/`[^`]*`/g, '').replace(/\([^)]*\)/g, '')
    const bareCjk = stripped.match(/https?:\/\/[^\s"'<>]+[。，；、）】]/g)
    if (bareCjk) {
      errors.push(`[BARE_URL_CJK] ${file}: ${bareCjk.slice(0, 2).join(', ')}`)
    }
    if (/\b(user_supplied|vendor_reported|third_party)\b/.test(text)) {
      errors.push(`[RAW_ENUM] ${file} exposes unlocalized English enum`)
    }
  }
}

const brands = JSON.parse(fs.readFileSync('docs/.vitepress/data/brands.json', 'utf-8'))
if (brands.length !== 34) errors.push(`[BRAND_COUNT] Expected 34 brands, got ${brands.length}`)
const missingAff = brands.filter((b) => !b.affiliateUrl)
if (missingAff.length > 0) errors.push(`[MISSING_AFFILIATE] ${missingAff.map((b) => b.name).join(', ')}`)
if (brands[0].id !== 'guangsuyun' || brands[0].affiliateUrl !== 'https://sahude.gsyvipaff.com/#/?code=keqgvT5Y') {
  errors.push('[PRIMARY_BRAND] Guangsuyun rank #01 or affiliate URL mismatch')
}

console.log(`[audit:content] Scanned ${files.length} files (${mdCount} markdown docs), ${brands.length} brands.`)
if (errors.length > 0) {
  console.error('[audit:content] FAILED with errors:')
  for (const e of errors) console.error('  -', e)
  process.exit(1)
}
console.log('[audit:content] PASS (0 local paths, 0 bare URL+CJK collisions, 0 raw enums, 34/34 affiliate URLs verified).')
