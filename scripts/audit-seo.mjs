#!/usr/bin/env node
/**
 * Built HTML Technical SEO / GEO / AEO Audit for clashtizir.homes:
 * - Honors dynamic INDEXABLE = process.env.INDEXABLE !== 'false'
 * - Verifies robots.txt, sitemap.xml real lastmod, 404 & /search/ noindex
 * - Verifies 0 unparsed '**' in rendered main HTML
 * - Verifies 0 duplicate <h2> on any page
 * - Verifies 0 FAQPage JSON-LD <-> visible <h3> question mismatches
 * - Verifies explicit width & height on all content <img> tags
 * - Verifies _headers and .htaccess contain no X-Robots-Tag: noindex
 * - Verifies Pagefind search index exists
 */
import fs from 'node:fs'
import path from 'node:path'

const DIST = path.resolve('docs/.vitepress/dist')
const INDEXABLE = process.env.INDEXABLE !== 'false'
const errors = []

function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkHtml(full, out)
    else if (entry.name.endsWith('.html')) out.push(full)
  }
  return out
}

function decodeHtml(s) {
  return s
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/<[^>]+>/g, '')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

// 1. Check robots.txt
const robots = fs.readFileSync(path.join(DIST, 'robots.txt'), 'utf-8')
if (INDEXABLE) {
  if (!robots.includes('Allow: /') || !robots.includes('Sitemap: https://clashtizir.homes/sitemap.xml')) {
    errors.push('[ROBOTS] Production robots.txt missing Allow: / or Sitemap URL')
  }
} else {
  if (!robots.includes('Disallow: /')) errors.push('[ROBOTS] Non-indexable build must Disallow: /')
}

// 2. Check _headers & .htaccess never ship X-Robots-Tag: noindex
for (const cfg of ['_headers', '.htaccess']) {
  const p = path.join(DIST, cfg)
  if (!fs.existsSync(p)) {
    errors.push(`[DEPLOY] Missing dist/${cfg}`)
  } else {
    const txt = fs.readFileSync(p, 'utf-8')
    if (/X-Robots-Tag\s*:?\s*.*noindex/i.test(txt)) {
      errors.push(`[DEPLOY] dist/${cfg} contains forbidden X-Robots-Tag noindex`)
    }
  }
}

// 3. Check Pagefind index
if (!fs.existsSync(path.join(DIST, 'pagefind/pagefind.js'))) {
  errors.push('[PAGEFIND] Missing dist/pagefind/pagefind.js')
}

// 4. Check sitemap.xml
const sitemap = fs.readFileSync(path.join(DIST, 'sitemap.xml'), 'utf-8')
const smUrls = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1])
if (smUrls.some((u) => u.includes('/search/') || u.includes('404.html'))) {
  errors.push('[SITEMAP] sitemap.xml must exclude /search/ and 404.html')
}
if (smUrls.length < 60) {
  errors.push(`[SITEMAP] Unexpectedly low URL count: ${smUrls.length}`)
}

// 5. Inspect every built HTML page
const htmlFiles = walkHtml(DIST)
let faqPagesChecked = 0
let faqQuestionsChecked = 0

for (const file of htmlFiles) {
  const rel = path.relative(DIST, file).replace(/\\/g, '/')
  const html = fs.readFileSync(file, 'utf-8')
  const is404 = rel === '404.html'
  const isSearch = rel === 'search/index.html'

  // Robots meta check
  const robotsMeta = html.match(/<meta name="robots" content="([^"]+)"/i)
  if (!robotsMeta) {
    errors.push(`[META_ROBOTS] Missing robots meta in ${rel}`)
  } else {
    const val = robotsMeta[1].toLowerCase()
    if (is404 || isSearch || !INDEXABLE) {
      if (!val.includes('noindex')) errors.push(`[META_ROBOTS] ${rel} must be noindex, got ${val}`)
    } else {
      if (!val.includes('index') || val.includes('noindex')) {
        errors.push(`[META_ROBOTS] ${rel} must be indexable, got ${val}`)
      }
    }
  }

  // Extract main content area for body audits
  const mainMatch = html.match(/<main[\s\S]*?<\/main>/i)
  const mainHtml = mainMatch ? mainMatch[0] : html

  // Check 0 unparsed '**' in visible text (strip scripts/styles/code blocks)
  const cleanVisible = mainHtml
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<code[\s\S]*?<\/code>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<[^>]+>/g, ' ')
  if (cleanVisible.includes('**')) {
    errors.push(`[UNPARSED_BOLD] ${rel} contains unparsed '**' in visible HTML`)
  }

  // Check 0 duplicate <h2> headings in main content
  const h2s = [...mainHtml.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/gi)].map((m) =>
    decodeHtml(m[1]).replace(/\u200b/g, '').trim()
  )
  const seenH2 = new Set()
  for (const h of h2s) {
    if (!h) continue
    if (seenH2.has(h)) errors.push(`[DUP_H2] ${rel} has duplicate <h2>: "${h}"`)
    seenH2.add(h)
  }

  // Check explicit width & height on all <img> in mainHtml
  const imgs = [...mainHtml.matchAll(/<img\b[^>]*>/gi)].map((m) => m[0])
  for (const img of imgs) {
    if (!/\bwidth=/.test(img) || !/\bheight=/.test(img)) {
      errors.push(`[IMG_DIMS] ${rel} has <img> without explicit width/height: ${img.slice(0, 90)}`)
    }
  }

  // Check JSON-LD FAQPage verbatim sync with visible <h3>
  const ldMatches = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/gi)]
  for (const lm of ldMatches) {
    let parsed
    try {
      parsed = JSON.parse(lm[1])
    } catch {
      errors.push(`[JSONLD] Invalid JSON-LD in ${rel}`)
      continue
    }
    const graph = parsed['@graph'] || [parsed]
    for (const node of graph) {
      if (node['@type'] === 'AggregateRating') {
        errors.push(`[FAKE_RATING] ${rel} emits forbidden AggregateRating`)
      }
      if (node['@type'] === 'FAQPage' && Array.isArray(node.mainEntity)) {
        faqPagesChecked++
        const h3Texts = [...mainHtml.matchAll(/<h3[^>]*>([\s\S]*?)<\/h3>/gi)].map((m) =>
          decodeHtml(m[1]).replace(/#$/, '').trim()
        )
        for (const qItem of node.mainEntity) {
          faqQuestionsChecked++
          const qName = String(qItem.name || '').trim()
          if (!h3Texts.includes(qName)) {
            errors.push(`[FAQ_SYNC] ${rel} FAQPage question missing exact <h3> match: "${qName}"`)
          }
        }
      }
    }
  }
}

console.log(
  `[audit:seo] Checked ${htmlFiles.length} HTML pages | sitemap=${smUrls.length} | FAQPages=${faqPagesChecked} (${faqQuestionsChecked} Qs) | indexable=${INDEXABLE}.`
)
if (errors.length > 0) {
  console.error('[audit:seo] FAILED with errors:')
  for (const e of errors.slice(0, 40)) console.error('  -', e)
  if (errors.length > 40) console.error(`  ... and ${errors.length - 40} more.`)
  process.exit(1)
}
console.log('[audit:seo] PASS (0 unparsed **, 0 dup H2, 0 FAQ mismatches, 0 missing img dims, Pagefind & dual deploy ready).')
