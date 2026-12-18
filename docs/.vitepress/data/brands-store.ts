import brandsRaw from './brands.json'
import type { BrandRecord } from './types'

export const BRANDS = brandsRaw as BrandRecord[]

export function getBrandById(id: string): BrandRecord | undefined {
  return BRANDS.find((b) => b.id === id)
}
