import brandsRaw from './brands.json'
import plansRaw from './plans.json'
import evidenceRaw from './evidence.json'
import clientsRaw from './clients.json'
import aiToolsRaw from './ai-tools.json'
import shortDramaRaw from './short-drama.json'
import resourcesRaw from './resources.json'

export * from './site'
export * from './network-entities'
export * from './seo-keywords'

export interface BrandPlan {
  planId: string
  brandId: string
  brandName: string
  name: string
  billingCycleRaw: string
  billingCycle: string
  billingCycleLabel: string
  priceRaw: string
  price: number | null
  currency: string
  trafficRaw: string
  trafficGb: number | null
  trafficPeriod: string
  monthlyEquivalent: number | null
  costPerGb: number | null
  notes: string
  brandRank?: number
  brandTier?: string
  brandUrl?: string
  affiliateUrl?: string | null
  promoCode?: string | null
  hasMeasuredEvidence?: boolean
  protocols?: string[]
  lineTypes?: string[]
}

export interface BrandRecord {
  rank: number
  id: string
  slug: string
  name: string
  tier: 'primary' | 'featured' | 'directory'
  tierLabel: string
  url: string
  archiveStatus: string
  seoTitle: string
  h1: string
  metaDescription: string
  infoGain: string
  answerFirst: string[]
  summary: string
  affiliateUrl: string | null
  promoCode: string | null
  protocols: string[]
  lineTypes: string[]
  clientTags: string[]
  features: string[]
  plans: BrandPlan[]
  planCount: number
  minMonthlyActual: number | null
  minMonthlyEq: number | null
  hasMonthly: boolean
  hasYearly: boolean
  hasOneTime: boolean
  hasFree: boolean
  networkSummary: string
  clientSummary: string
  scenarioSummary: string
  comparePeers: string
  limitsSummary: string
  offerSummary: string
  availabilitySummary: string
  priceNotes: string
  facts: { id: string; relation: string; value: string; status: string }[]
  keywords: { keyword: string; intent: string }[]
  faqs: { q: string; a: string }[]
  historicalSpeed: { region: string; latency: string; download: string }[]
  historicalSpeedNote: string
  extraMeta: Record<string, any>
  evidenceIds: string[]
  hasMeasuredEvidence: boolean
  updatedAt: string
}

export interface EvidenceRecord {
  id: string
  brandId: string
  brandName: string
  title: string
  category: string
  image: string
  width: number
  height: number
  testedDate: string
  testedTimeCst: string
  protocol: string
  tool: string
  backend: string
  nodeCount: string
  sourceLabel: string
  dateConfidence?: string
  reviewNote?: string
  highlights: string[]
  limitations: string
}

export interface ClientRecord {
  order: number
  id: string
  slug: string
  name: string
  platformsRaw: string
  platforms: string[]
  officialUrl: string
  core: string
  protocols: string
  subscriptionSupport: string
  pricing: string
  intro: string
  limitations: string
  faqs: { q: string; a: string }[]
  updatedAt: string
}

export interface AiToolRecord {
  code: string
  id: string
  name: string
  category: string
  provider: string
  officialUrl: string
  status: string
  sources: string[]
  seoTitle: string
  description: string
  intro: string
  recommendedUrl: string
  keywords: string[]
  faqs: { q: string; a: string }[]
  updatedAt: string
}

export interface ShortDramaToolRecord {
  code: string
  id: string
  name: string
  category: string
  productType: string
  officialUrl: string
  status: string
  positioning: string
  workflowTask: string
  limitations: string
  comparePeers: string
  keywords: string[]
  faqs: { q: string; a: string }[]
  existingAiEntityId: string | null
  updatedAt: string
}

export interface FreeResourceRecord {
  code: string
  id: string
  name: string
  provider: string
  category: string
  platform: string
  officialUrl: string
  status: string
  freeType: string
  intro: string
  limitations: string
  tutorialHint: string
  faqs: { q: string; a: string }[]
  updatedAt: string
}

export const BRANDS = brandsRaw as BrandRecord[]
export const PLANS = plansRaw as BrandPlan[]
export const EVIDENCE = evidenceRaw as EvidenceRecord[]
export const CLIENTS = clientsRaw as ClientRecord[]
export const AI_TOOLS = aiToolsRaw as AiToolRecord[]
export const SHORT_DRAMA_TOOLS = shortDramaRaw as ShortDramaToolRecord[]
export const FREE_RESOURCES = resourcesRaw as FreeResourceRecord[]

export function getBrandById(id: string): BrandRecord | undefined {
  return BRANDS.find((b) => b.id === id)
}

export function getEvidenceByBrand(brandId: string): EvidenceRecord[] {
  return EVIDENCE.filter((e) => e.brandId === brandId)
}
