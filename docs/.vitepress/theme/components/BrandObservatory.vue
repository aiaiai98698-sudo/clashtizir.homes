<script setup lang="ts">
import { computed } from 'vue'
import { SITE_CONFIG } from '../../data/site'
import { BRAND_OBSERVATORY_PROFILES } from '../../data/observatory-metrics'

const props = defineProps<{
  brandId: string
}>()

const profile = computed(() => BRAND_OBSERVATORY_PROFILES[props.brandId])
const svgHeight = computed(() => {
  const count = profile.value?.regions.length || 5
  return 44 + count * 44
})
</script>

<template>
  <div v-if="profile" class="obs-card">
    <div class="obs-header">
      <div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">
          <span class="obs-tag obs-tag-ok">原图人工核读提炼</span>
          <span class="obs-tag">协议：{{ profile.protocol }}</span>
          <span class="obs-tag obs-tag-muted">{{ profile.testedTimeCst }}</span>
        </div>
        <h3 class="obs-title">{{ profile.brandName }} 实测区域吞吐观测面板（0 基线）</h3>
        <div class="obs-sub">{{ profile.subtitle }} ｜ 测试端：{{ profile.backend }}</div>
      </div>
    </div>

    <div class="obs-panel" style="margin-bottom:16px">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px">
        <strong style="font-size:13.5px;color:#f1f5f9">
          {{ profile.metricMode === 'peak_primary' ? '各区域代表节点最大下载速度对照（单位：MB/s，0 基线）' : '各区域代表节点平均与峰值速度对照（单位：MB/s，0 基线）' }}
        </strong>
        <div style="display:flex;gap:14px;font-size:12px;color:#b3c0d1">
          <span v-if="profile.metricMode === 'avg_and_peak'">
            <span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#54c6a0;margin-right:4px"></span>平均速度
          </span>
          <span>
            <span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#38bdf8;margin-right:4px"></span>最大/峰值速度
          </span>
        </div>
      </div>

      <svg
        :viewBox="`0 0 760 ${svgHeight}`"
        width="760"
        :height="svgHeight"
        role="img"
        :aria-label="`${profile.brandName} 各地区节点实测速度零基线条形图`"
        style="width:100%;height:auto;display:block"
      >
        <line x1="200" y1="8" x2="200" :y2="svgHeight - 28" stroke="#334155" stroke-width="1" />
        <line x1="365" y1="8" x2="365" :y2="svgHeight - 28" stroke="#29374b" stroke-dasharray="3,3" stroke-width="1" />
        <line x1="530" y1="8" x2="530" :y2="svgHeight - 28" stroke="#29374b" stroke-dasharray="3,3" stroke-width="1" />
        <line x1="695" y1="8" x2="695" :y2="svgHeight - 28" stroke="#29374b" stroke-dasharray="3,3" stroke-width="1" />
        <text x="200" :y="svgHeight - 10" fill="#b3c0d1" font-size="11" text-anchor="middle">0</text>
        <text x="365" :y="svgHeight - 10" fill="#b3c0d1" font-size="11" text-anchor="middle">{{ Math.round(profile.maxScaleMb / 3) }} MB/s</text>
        <text x="530" :y="svgHeight - 10" fill="#b3c0d1" font-size="11" text-anchor="middle">{{ Math.round((profile.maxScaleMb * 2) / 3) }} MB/s</text>
        <text x="695" :y="svgHeight - 10" fill="#b3c0d1" font-size="11" text-anchor="middle">{{ profile.maxScaleMb }} MB/s</text>

        <g v-for="(r, idx) in profile.regions" :key="r.region" :transform="`translate(0, ${14 + idx * 44})`">
          <text x="190" y="21" fill="#e2e8f0" font-size="12" text-anchor="end">{{ r.region }}</text>
          <template v-if="profile.metricMode === 'avg_and_peak' && r.avgMb !== null">
            <rect x="200" y="3" :width="Math.min(495, (r.avgMb / profile.maxScaleMb) * 495)" height="12" rx="2" fill="#54c6a0" />
            <text :x="206 + Math.min(495, (r.avgMb / profile.maxScaleMb) * 495)" y="13" fill="#a7f3d0" font-size="10.5">{{ r.avgMb.toFixed(1) }}</text>
            <rect x="200" y="19" :width="Math.min(495, (r.peakMb / profile.maxScaleMb) * 495)" height="10" rx="2" fill="#38bdf8" opacity="0.88" />
            <text :x="206 + Math.min(495, (r.peakMb / profile.maxScaleMb) * 495)" y="28" fill="#bae6fd" font-size="10.5">{{ r.peakMb.toFixed(1) }}</text>
          </template>
          <template v-else>
            <rect x="200" y="9" :width="Math.min(495, (r.peakMb / profile.maxScaleMb) * 495)" height="15" rx="3" fill="#38bdf8" />
            <text :x="206 + Math.min(495, (r.peakMb / profile.maxScaleMb) * 495)" y="21" fill="#bae6fd" font-size="11">{{ r.peakMb.toFixed(2) }} MB/s</text>
          </template>
        </g>
      </svg>
    </div>

    <div class="obs-table-wrap" style="margin-bottom:14px">
      <table class="obs-table">
        <thead>
          <tr>
            <th>区域代表</th>
            <th>延迟特征</th>
            <th v-if="profile.metricMode === 'avg_and_peak'">平均 (MB/s)</th>
            <th>最大/峰值 (MB/s)</th>
            <th>同区分布与异常备注</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="r in profile.regions" :key="r.region">
            <td>{{ r.sampleNode }}</td>
            <td class="obs-num">{{ r.rttMs }}</td>
            <td v-if="profile.metricMode === 'avg_and_peak'" class="obs-num" style="color:#54c6a0;font-weight:700">
              {{ r.avgMb !== null ? r.avgMb.toFixed(2) : '—' }}
            </td>
            <td class="obs-num" style="color:#38bdf8">{{ r.peakMb.toFixed(2) }}</td>
            <td style="font-size:12px;color:#b3c0d1">{{ r.note }}</td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="obs-panel-2" style="font-size:12.5px;color:#e2e8f0;line-height:1.65">
      <strong style="color:#e7b96b">异常节点与口径如实披露：</strong>
      <ul style="margin:6px 0 0;padding-left:18px;color:#cbd5e1">
        <li v-for="(a, i) in profile.anomalies" :key="i">{{ a }}</li>
      </ul>
    </div>

    <div class="obs-foot">
      <span>{{ profile.disclaimer }}</span>
      <span class="obs-watermark">制图：{{ SITE_CONFIG.brandName }} · {{ SITE_CONFIG.domain }}</span>
    </div>
  </div>
</template>
