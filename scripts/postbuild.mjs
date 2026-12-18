#!/usr/bin/env node
/**
 * Postbuild generator for clashtizir.homes:
 * - Dynamically emits robots.txt honoring INDEXABLE !== 'false'
 * - Builds sitemap.xml with real per-URL <lastmod> from frontmatter dateModified
 * - Excludes 404.html and /search/ from sitemap.xml
 * - Generates rss.xml for core reviews and guides
 * - Verifies 404.html carries <meta name="robots" content="noindex, nofollow">
 */
import fs from 'node:fs'
import path from 'node:path'

const SITE_ORIGIN = 'https://clashtizir.homes'
const SITE_NAME = 'clash梯子软件'
const INDEXABLE = process.env.INDEXABLE !== 'false'
const DOCS_DIR = path.resolve('docs')
const DIST_DIR = path.resolve('docs/.vitepress/dist')

function walkMd(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name.startsWith('.') || entry.name === 'public' || entry.name === 'node_modules') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkMd(full, out)
    else if (entry.name.endsWith('.md')) out.push(full)
  }
  return out
}

function parseFrontmatter(content) {
  const m = content.match(/^---\r?\n([\s\S]*?)\r?\n---/)
  if (!m) return {}
  const block = m[1]
  const get = (key) => {
    const r = block.match(new RegExp(`^${key}:\\s*(.+)$`, 'm'))
    return r ? r[1].trim().replace(/^["']|["']$/g, '') : ''
  }
  return {
    title: get('title'),
    description: get('description'),
    dateModified: get('dateModified') || '2026-12-18',
    canonicalPath: get('canonicalPath'),
    noindex: /^noindex:\s*true/m.test(block),
  }
}

function xmlEsc(s) {
  return String(s || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

// 1. Write robots.txt into dist (and sync docs/public/robots.txt)
// Note: Do NOT Disallow /search/ in robots.txt so crawlers can read its <meta name="robots" content="noindex, nofollow">
const robotsTxt = INDEXABLE
  ? `User-agent: *\nAllow: /\n\nSitemap: ${SITE_ORIGIN}/sitemap.xml\n`
  : `User-agent: *\nDisallow: /\n`

fs.writeFileSync(path.join(DIST_DIR, 'robots.txt'), robotsTxt, 'utf-8')
fs.writeFileSync(path.join(DOCS_DIR, 'public/robots.txt'), robotsTxt, 'utf-8')

// 2. Collect all public pages with real dateModified
const mdFiles = walkMd(DOCS_DIR)
const pages = []

for (const file of mdFiles) {
  const rel = path.relative(DOCS_DIR, file).replace(/\\/g, '/')
  if (rel === '404.md') continue
  const raw = fs.readFileSync(file, 'utf-8')
  const fm = parseFrontmatter(raw)
  if (fm.noindex) continue

  const urlPath =
    fm.canonicalPath ||
    (rel === 'index.md' ? '/' : '/' + rel.replace(/index\.md$/, '').replace(/\.md$/, '/'))

  if (urlPath === '/search/' || urlPath === '/404.html') continue
  const lastmod = /^\d{4}-\d{2}-\d{2}/.test(fm.dateModified)
    ? fm.dateModified.slice(0, 10)
    : '2026-12-18'

  const priority =
    urlPath === '/'
      ? '1.0'
      : urlPath === '/brands/guangsuyun/' || urlPath === '/rankings/' || urlPath === '/clients/'
        ? '0.9'
        : urlPath.startsWith('/brands/') || urlPath.startsWith('/benchmarks/')
          ? '0.8'
          : '0.7'

  pages.push({
    url: `${SITE_ORIGIN}${urlPath}`,
    urlPath,
    title: fm.title || SITE_NAME,
    description: fm.description || '',
    lastmod,
    priority,
  })
}

pages.sort((a, b) => a.urlPath.localeCompare(b.urlPath))

// 3. Emit sitemap.xml
const sitemapXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map(
    (p) =>
      `  <url>\n    <loc>${xmlEsc(p.url)}</loc>\n    <lastmod>${p.lastmod}</lastmod>\n    <priority>${p.priority}</priority>\n  </url>`
  ),
  '</urlset>',
  '',
].join('\n')
fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf-8')

// 4. Emit rss.xml (top 25 core pages)
const rssItems = pages
  .filter((p) => p.urlPath === '/brands/guangsuyun/' || p.urlPath.startsWith('/brands/') || p.urlPath.startsWith('/guides/') || p.urlPath.startsWith('/rankings/') || p.urlPath === '/benchmarks/')
  .slice(0, 25)

const rssXml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<rss version="2.0">',
  '  <channel>',
  `    <title>${xmlEsc(SITE_NAME)} · 最新实测与评测档案</title>`,
  `    <link>${SITE_ORIGIN}/</link>`,
  `    <description>${xmlEsc('clash梯子软件（clashtizir.homes）34 家机场档案、24 份实测截图与 Clash 客户端教程更新源')}</description>`,
  '    <language>zh-cn</language>',
  ...rssItems.map(
    (p) =>
      `    <item>\n      <title>${xmlEsc(p.title)}</title>\n      <link>${xmlEsc(p.url)}</link>\n      <guid>${xmlEsc(p.url)}</guid>\n      <pubDate>${new Date(`${p.lastmod}T08:00:00Z`).toUTCString()}</pubDate>\n      <description>${xmlEsc(p.description)}</description>\n    </item>`
  ),
  '  </channel>',
  '</rss>',
  '',
].join('\n')
fs.writeFileSync(path.join(DIST_DIR, 'rss.xml'), rssXml, 'utf-8')

// 5. Enforce 404.html robots noindex, nofollow + add data-pagefind-body onto main content across public HTML for clean search snippets
function walkHtml(dir, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walkHtml(full, out)
    else if (entry.name.endsWith('.html')) out.push(full)
  }
  return out
}

let pfTagged = 0
for (const htmlFile of walkHtml(DIST_DIR)) {
  const relHtml = path.relative(DIST_DIR, htmlFile).replace(/\\/g, '/')
  if (relHtml === '404.html' || relHtml === 'search/index.html') continue
  let html = fs.readFileSync(htmlFile, 'utf-8')
  if (!html.includes('data-pagefind-body')) {
    if (html.includes('<main class="main"')) {
      html = html.replace('<main class="main"', '<main data-pagefind-body class="main"')
      pfTagged++
    } else if (html.includes('<div class="VPContent')) {
      html = html.replace('<div class="VPContent', '<div data-pagefind-body class="VPContent')
      pfTagged++
    }
    fs.writeFileSync(htmlFile, html, 'utf-8')
  }
}

const notFoundPath = path.join(DIST_DIR, '404.html')
if (fs.existsSync(notFoundPath)) {
  let html = fs.readFileSync(notFoundPath, 'utf-8')
  if (!/meta name="robots"[^>]*noindex/i.test(html)) {
    html = html.replace('</head>', '  <meta name="robots" content="noindex, nofollow">\n  </head>')
    fs.writeFileSync(notFoundPath, html, 'utf-8')
  }
}

console.log(
  `[postbuild] indexable=${INDEXABLE} | sitemap=${pages.length} URLs | rss=${rssItems.length} items | pagefind-body=${pfTagged} pages | robots.txt & 404.html synced.`
)
