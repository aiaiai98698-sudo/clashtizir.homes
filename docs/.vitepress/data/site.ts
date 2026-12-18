export const SITE_CONFIG = {
  domain: 'clashtizir.homes',
  origin: 'https://clashtizir.homes',
  brandName: 'clash梯子软件',
  brandShort: 'ClashTizi Lab',
  tagline: 'Clash 客户端选型 × 实测机场数据库 × 消费决策工作台',
  description:
    'clash梯子软件（clashtizir.homes）是专注 Clash/Mihomo/sing-box 客户端选型、34 家机场品牌与 224 档套餐价格数据库、24 份实测测速/解锁证据及 AI 工具知识的中文独立评测与消费决策平台。',
  primaryBrandId: 'guangsuyun',
  primaryBrandName: '光速云',
  telegramHandle: '@XXFF555333',
  telegramUrl: 'https://t.me/XXFF555333',
  updatedAt: '2026-12-18',
  affiliateDisclosure:
    '含推广链接，通过链接注册可能为本站带来佣金。本站并非任何被评测品牌官方，编辑评价、品牌资料与商业推广保持明确区分；购买前请核对实时价格与条款。',
  affiliateRel: 'nofollow sponsored noopener',
  externalRel: 'noopener noreferrer',
} as const

export function isIndexable(): boolean {
  if (typeof process !== 'undefined' && process.env && process.env.INDEXABLE === 'false') {
    return false
  }
  return true
}

export const SITE_STATS = {
  brands: 34,
  featuredBrands: 15,
  measuredBrands: 18,
  evidenceAssets: 24,
  plans: 224,
  clients: 28,
  aiTools: 45,
  shortDramaTools: 40,
  freeResources: 48,
} as const
