import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type HeadConfig } from 'vitepress'
import brandsData from './data/brands.json'

const SITE_ORIGIN = 'https://clashtizir.homes'
const SITE_NAME = 'clash梯子软件'
const INDEXABLE = process.env.INDEXABLE !== 'false'

const SEGMENT_LABELS: Record<string, string> = {
  rankings: '机场推荐排行',
  budget: '便宜与年付低价',
  iepl: 'IEPL/IPLC 专线',
  'unlimited-traffic': '不限时与大流量',
  brands: '机场品牌大全',
  tools: '消费决策工作台',
  'plan-matcher': '预算选择器',
  compare: '多品牌对比',
  'traffic-calculator': '流量计算器',
  prices: '套餐价格库',
  benchmarks: '实测证据库',
  methodology: '测速方法论',
  clients: 'Clash 客户端',
  windows: 'Windows 客户端',
  macos: 'macOS 客户端',
  android: 'Android 客户端',
  ios: 'iOS 客户端',
  linux: 'Linux 客户端',
  openwrt: 'OpenWrt 软路由',
  guides: '使用教程',
  'clash-verge-tutorial': 'Clash Verge 教程',
  troubleshooting: '故障排查',
  'vpn-vs-airport': 'VPN 与机场区别',
  network: '线路与协议百科',
  ai: 'AI 工具知识库',
  scenarios: 'AI 与流媒体场景',
  'short-drama': 'AI 短剧与漫剧专题',
  resources: '免费资源库',
  risk: '跑路预警与避坑',
  about: '关于与治理',
  'editorial-policy': '编辑独立性与台账',
  seo: 'SEO 架构',
  'keyword-map': '关键词与 URL 映射',
  'guangsuyun-vs-twilight': '光速云 vs 暮光加速',
  'guangsuyun-vs-flycat': '光速云 vs 飞猫云',
  'guangsuyun-vs-breezenet': '光速云 vs 微风网络',
  'guangsuyun-vs-worryfree': '光速云 vs 无忧链接',
  'guangsuyun-vs-roxi': '光速云 vs Roxi',
  'clash-verge-vs-flclash': 'Clash Verge Rev vs FlClash',
  'shadowrocket-vs-stash': 'Shadowrocket vs Stash',
  'openclash-vs-homeproxy': 'OpenClash vs HomeProxy',
  search: '全站搜索',
  sitemap: '网站地图',
}

const BRAND_NAME_MAP = new Map<string, string>(
  (brandsData as Array<{ slug: string; name: string }>).map((b) => [b.slug, b.name])
)

function formatDateYmd(val: unknown): string {
  if (typeof val === 'string' && /^\d{4}-\d{2}-\d{2}/.test(val)) {
    return val.slice(0, 10)
  }
  return '2026-12-18'
}

function buildCanonicalPath(relativePath: string, frontmatterPath?: string): string {
  if (frontmatterPath) return frontmatterPath
  if (relativePath === 'index.md') return '/'
  if (relativePath === '404.md') return '/404.html'
  const clean = relativePath.replace(/index\.md$/, '').replace(/\.md$/, '/')
  return '/' + clean.replace(/^\/+/, '')
}

function buildBreadcrumbList(canonicalPath: string, pageTitle: string) {
  const items: Array<{ '@type': string; position: number; name: string; item: string }> = [
    { '@type': 'ListItem', position: 1, name: SITE_NAME, item: `${SITE_ORIGIN}/` },
  ]
  if (canonicalPath === '/' || canonicalPath === '/404.html') return items
  const parts = canonicalPath.replace(/^\/|\/$/g, '').split('/').filter(Boolean)
  let acc = ''
  parts.forEach((seg, idx) => {
    acc += `/${seg}`
    const isLast = idx === parts.length - 1
    const name =
      BRAND_NAME_MAP.get(seg) ||
      SEGMENT_LABELS[seg] ||
      (isLast ? pageTitle.split('｜')[0] : seg)
    items.push({
      '@type': 'ListItem',
      position: idx + 2,
      name,
      item: `${SITE_ORIGIN}${acc}/`,
    })
  })
  return items
}

const brandSidebarItems = (brandsData as Array<{ rank: number; slug: string; name: string; hasMeasuredEvidence: boolean }>)
  .slice(0, 15)
  .map((b) => ({
    text: `#${String(b.rank).padStart(2, '0')} ${b.name}${b.hasMeasuredEvidence ? ' · 实测' : ''}`,
    link: `/brands/${b.slug}/`,
  }))

export default defineConfig({
  lang: 'zh-CN',
  title: SITE_NAME,
  titleTemplate: false,
  description:
    'clash梯子软件（clashtizir.homes）专注 Clash Verge Rev、Mihomo、sing-box 与 Shadowrocket 客户端选型、34 家机场品牌档案、224 档套餐价格与 24 份 2026 原始测速/解锁证据。',
  appearance: false,
  lastUpdated: false,
  vite: {
    resolve: {
      alias: [
        {
          find: /^.*\/VPNavBarMenuGroup\.vue$/,
          replacement: fileURLToPath(
            new URL('./theme/components/ClickableNavGroup.vue', import.meta.url)
          ),
        },
      ],
    },
  },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: '/brand/logo.svg' }],
    ['meta', { name: 'theme-color', content: '#1d4ed8' }],
    ['meta', { property: 'og:site_name', content: SITE_NAME }],
    ['meta', { property: 'og:locale', content: 'zh_CN' }],
    ['meta', { property: 'og:image', content: `${SITE_ORIGIN}/brand/og-cover.png` }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:image', content: `${SITE_ORIGIN}/brand/og-cover.png` }],
    ...(process.env.SITE_VERIFY_GOOGLE
      ? [['meta', { name: 'google-site-verification', content: process.env.SITE_VERIFY_GOOGLE }] as HeadConfig]
      : []),
    ...(process.env.SITE_VERIFY_BING
      ? [['meta', { name: 'msvalidate.01', content: process.env.SITE_VERIFY_BING }] as HeadConfig]
      : []),
    ...(process.env.SITE_VERIFY_BAIDU
      ? [['meta', { name: 'baidu-site-verification', content: process.env.SITE_VERIFY_BAIDU }] as HeadConfig]
      : []),
    ...(process.env.SITE_VERIFY_SHENMA
      ? [['meta', { name: 'shenma-site-verification', content: process.env.SITE_VERIFY_SHENMA }] as HeadConfig]
      : []),
  ],

  markdown: {
    externalLinks: {
      target: '_blank',
      rel: 'noopener noreferrer',
    },
  },

  transformHead({ pageData }) {
    const heads: HeadConfig[] = []
    const fm = pageData.frontmatter || {}
    const is404 = pageData.isNotFound || pageData.relativePath === '404.md'
    const canonicalPath = buildCanonicalPath(pageData.relativePath, fm.canonicalPath)
    const canonicalUrl = `${SITE_ORIGIN}${canonicalPath}`
    const isNoindex = !INDEXABLE || is404 || fm.noindex === true
    const dateModified = formatDateYmd(fm.dateModified)
    const pageTitle = (fm.title as string) || pageData.title || SITE_NAME
    const pageDesc = (fm.description as string) || pageData.description || ''

    heads.push(['meta', { name: 'robots', content: isNoindex ? 'noindex, nofollow' : 'index, follow' }])
    if (!is404) {
      heads.push(['link', { rel: 'canonical', href: canonicalUrl }])
      heads.push(['meta', { property: 'og:type', content: canonicalPath === '/' ? 'website' : 'article' }])
      heads.push(['meta', { property: 'og:title', content: pageTitle }])
      heads.push(['meta', { property: 'og:description', content: pageDesc }])
      heads.push(['meta', { property: 'og:url', content: canonicalUrl }])
    }

    if (!is404) {
      const schemaType = (fm.schemaType as string) || (canonicalPath === '/' ? 'WebSite' : 'WebPage')
      const graph: Record<string, unknown>[] = [
        {
          '@type': 'Organization',
          '@id': `${SITE_ORIGIN}/#organization`,
          name: SITE_NAME,
          url: `${SITE_ORIGIN}/`,
          logo: {
            '@type': 'ImageObject',
            url: `${SITE_ORIGIN}/brand/logo.svg`,
            width: 36,
            height: 36,
          },
          sameAs: ['https://t.me/XXFF555333'],
        },
        {
          '@type': 'WebSite',
          '@id': `${SITE_ORIGIN}/#website`,
          url: `${SITE_ORIGIN}/`,
          name: SITE_NAME,
          inLanguage: 'zh-CN',
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
          potentialAction: {
            '@type': 'SearchAction',
            target: `${SITE_ORIGIN}/search/?q={search_term_string}`,
            'query-input': 'required name=search_term_string',
          },
        },
      ]

      if (schemaType !== 'WebSite') {
        graph.push({
          '@type': schemaType,
          '@id': `${canonicalUrl}#webpage`,
          url: canonicalUrl,
          name: pageTitle,
          headline: pageTitle,
          description: pageDesc,
          inLanguage: 'zh-CN',
          dateModified,
          isPartOf: { '@id': `${SITE_ORIGIN}/#website` },
          publisher: { '@id': `${SITE_ORIGIN}/#organization` },
        })
      }

      const crumbs = buildBreadcrumbList(canonicalPath, pageTitle)
      if (crumbs.length > 1) {
        graph.push({
          '@type': 'BreadcrumbList',
          '@id': `${canonicalUrl}#breadcrumb`,
          itemListElement: crumbs,
        })
      }

      if (Array.isArray(fm.faqs) && fm.faqs.length > 0) {
        graph.push({
          '@type': 'FAQPage',
          '@id': `${canonicalUrl}#faq`,
          mainEntity: fm.faqs.map((item: { q: string; a: string }) => ({
            '@type': 'Question',
            name: item.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.a,
            },
          })),
        })
      }

      heads.push([
        'script',
        { type: 'application/ld+json' },
        JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
      ])
    }

    return heads
  },

  themeConfig: {
    logo: { src: '/brand/logo.svg', width: 24, height: 24, alt: SITE_NAME },
    siteTitle: SITE_NAME,
    outline: { level: [2, 3], label: '本页目录' },
    docFooter: { prev: '上一篇', next: '下一篇' },
    returnToTopLabel: '返回顶部',
    sidebarMenuLabel: '栏目导航',
    nav: [
      {
        text: '机场推荐',
        items: [
          { text: '机场综合推荐排行（15家重点）', link: '/rankings/' },
          { text: '便宜与年付低价机场', link: '/rankings/budget/' },
          { text: 'IEPL / IPLC 专线机场', link: '/rankings/iepl/' },
          { text: '不限时与大流量套餐', link: '/rankings/unlimited-traffic/' },
          { text: '机场品牌大全（34家）', link: '/brands/' },
        ],
      },
      {
        text: '套餐与工具',
        items: [
          { text: '消费决策工作台总览', link: '/tools/' },
          { text: '预算选择器与套餐匹配', link: '/tools/plan-matcher/' },
          { text: '多品牌横向对比工作台', link: '/tools/compare/' },
          { text: 'A vs B 深度对比专页（8组）', link: '/compare/' },
          { text: '流量需求与不限时计算器', link: '/tools/traffic-calculator/' },
          { text: '224 档套餐价格数据库', link: '/prices/' },
        ],
      },
      {
        text: '品牌实测',
        items: [
          { text: '2026 测速与解锁证据库（24图）', link: '/benchmarks/' },
          { text: '光速云万字深度评测（主推）', link: '/brands/guangsuyun/' },
          { text: '无忧链接测速与解锁档案', link: '/brands/worryfree/' },
          { text: '测速方法论与防假图指南', link: '/benchmarks/methodology/' },
        ],
      },
      {
        text: 'Clash 客户端',
        items: [
          { text: '28 款客户端总览与兼容查询', link: '/clients/' },
          { text: 'Windows 代理客户端', link: '/clients/windows/' },
          { text: 'macOS 代理客户端', link: '/clients/macos/' },
          { text: 'Android 安卓客户端', link: '/clients/android/' },
          { text: 'iOS / iPadOS 小火箭与 Stash', link: '/clients/ios/' },
          { text: 'Linux 与 OpenWrt 软路由', link: '/clients/openwrt/' },
        ],
      },
      {
        text: '教程与网络',
        items: [
          { text: '新手使用与订阅教程中心', link: '/guides/' },
          { text: 'Clash Verge Rev 完整配置教程', link: '/guides/clash-verge-tutorial/' },
          { text: '连接故障与订阅报错排查', link: '/guides/troubleshooting/' },
          { text: '线路架构与传输协议百科', link: '/network/' },
          { text: 'VPN、机场与游戏加速器区别', link: '/guides/vpn-vs-airport/' },
        ],
      },
      {
        text: 'AI 与资源',
        items: [
          { text: 'AI 工具知识库（45款）', link: '/ai/' },
          { text: 'ChatGPT / Gemini / 流媒体场景', link: '/ai/scenarios/' },
          { text: 'AI 短剧与漫剧专题（40工具+成本）', link: '/ai/short-drama/' },
          { text: '免费网络与建站资源库（48项）', link: '/resources/' },
        ],
      },
      {
        text: '避坑与搜索',
        items: [
          { text: '机场跑路预警与避坑指南', link: '/risk/' },
          { text: '数据台账与商业透明声明', link: '/about/editorial-policy/' },
          { text: 'SEO/GEO 关键词归属台账', link: '/seo/keyword-map/' },
          { text: 'Pagefind 全站搜索', link: '/search/' },
          { text: '全站 HTML 网站地图', link: '/sitemap/' },
        ],
      },
    ],

    sidebar: {
      '/brands/': [
        {
          text: '品牌数据库总览',
          items: [
            { text: '34 家机场品牌大全', link: '/brands/' },
            { text: '224 档套餐价格库', link: '/prices/' },
            { text: '多品牌横向对比', link: '/tools/compare/' },
          ],
        },
        {
          text: '重点商业推荐（#01–#15）',
          items: brandSidebarItems,
        },
      ],
      '/rankings/': [
        {
          text: '机场推荐与细分榜单',
          items: [
            { text: '综合推荐排行', link: '/rankings/' },
            { text: '便宜与年付低价', link: '/rankings/budget/' },
            { text: 'IEPL / IPLC 专线', link: '/rankings/iepl/' },
            { text: '不限时与大流量', link: '/rankings/unlimited-traffic/' },
          ],
        },
        {
          text: '配套工具与证据',
          items: [
            { text: '光速云万字实测评测', link: '/brands/guangsuyun/' },
            { text: '预算选择器', link: '/tools/plan-matcher/' },
            { text: '24 份原始实测截图', link: '/benchmarks/' },
          ],
        },
      ],
      '/clients/': [
        {
          text: 'Clash 与全平台客户端',
          items: [
            { text: '28 款客户端总览', link: '/clients/' },
            { text: 'Windows 客户端', link: '/clients/windows/' },
            { text: 'macOS 客户端', link: '/clients/macos/' },
            { text: 'Android 客户端', link: '/clients/android/' },
            { text: 'iOS / iPadOS 客户端', link: '/clients/ios/' },
            { text: 'Linux 客户端', link: '/clients/linux/' },
            { text: 'OpenWrt 软路由插件', link: '/clients/openwrt/' },
          ],
        },
        {
          text: '配套教程',
          items: [
            { text: 'Clash Verge Rev 配置教程', link: '/guides/clash-verge-tutorial/' },
            { text: '故障诊断与修复', link: '/guides/troubleshooting/' },
          ],
        },
      ],
      '/tools/': [
        {
          text: '消费决策工作台',
          items: [
            { text: '工具总览', link: '/tools/' },
            { text: '预算选择器与套餐匹配', link: '/tools/plan-matcher/' },
            { text: '多品牌横向对比', link: '/tools/compare/' },
            { text: 'A vs B 深度对比专页', link: '/compare/' },
            { text: '流量需求计算器', link: '/tools/traffic-calculator/' },
            { text: '224 档套餐价格库', link: '/prices/' },
          ],
        },
      ],
      '/compare/': [
        {
          text: '机场深度横向对比',
          items: [
            { text: '全部 A vs B 对比总览', link: '/compare/' },
            { text: '光速云 vs 暮光加速', link: '/compare/guangsuyun-vs-twilight/' },
            { text: '光速云 vs 飞猫云', link: '/compare/guangsuyun-vs-flycat/' },
            { text: '光速云 vs 微风网络', link: '/compare/guangsuyun-vs-breezenet/' },
            { text: '光速云 vs 无忧链接', link: '/compare/guangsuyun-vs-worryfree/' },
            { text: '光速云 vs Roxi', link: '/compare/guangsuyun-vs-roxi/' },
          ],
        },
        {
          text: '代理客户端深度对比',
          items: [
            { text: 'Clash Verge Rev vs FlClash', link: '/compare/clash-verge-vs-flclash/' },
            { text: 'Shadowrocket vs Stash', link: '/compare/shadowrocket-vs-stash/' },
            { text: 'OpenClash vs HomeProxy', link: '/compare/openclash-vs-homeproxy/' },
          ],
        },
      ],
      '/guides/': [
        {
          text: '教程与网络百科',
          items: [
            { text: '使用教程总览', link: '/guides/' },
            { text: 'Clash Verge Rev 配置教程', link: '/guides/clash-verge-tutorial/' },
            { text: '连接故障与报错排查', link: '/guides/troubleshooting/' },
            { text: 'VPN 与机场加速器区别', link: '/guides/vpn-vs-airport/' },
            { text: '线路与协议技术百科', link: '/network/' },
            { text: '跑路预警与避坑指南', link: '/risk/' },
          ],
        },
      ],
      '/ai/': [
        {
          text: 'AI 工具与免费资源',
          items: [
            { text: '45 款 AI 工具知识库', link: '/ai/' },
            { text: 'AI 与流媒体网络场景', link: '/ai/scenarios/' },
            { text: 'AI 短剧与漫剧制作专题', link: '/ai/short-drama/' },
            { text: '48 项免费实用资源库', link: '/resources/' },
          ],
        },
      ],
    },

    footer: {
      message:
        '本站（clashtizir.homes）为独立中文评测与客户端知识平台，非任何品牌官方；站内部分链接含推广参数，编辑评价与商业推荐明确区分。<br/>联系勘误与情报反馈：Telegram <a href="https://t.me/XXFF555333" target="_blank" rel="noopener noreferrer">@XXFF555333</a> · <a href="/about/editorial-policy/">数据台账与商业披露</a> · <a href="/sitemap/">全站地图</a>',
      copyright: '© 2026 clash梯子软件 (clashtizir.homes)',
    },
  },
})
