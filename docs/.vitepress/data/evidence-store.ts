import evidenceRaw from './evidence.json'
import type { EvidenceRecord } from './types'

export const EVIDENCE = evidenceRaw as EvidenceRecord[]

export function getEvidenceByBrand(brandId: string): EvidenceRecord[] {
  return EVIDENCE.filter((e) => e.brandId === brandId)
}
