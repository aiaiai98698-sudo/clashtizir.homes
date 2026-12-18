<script setup lang="ts">
import { SITE_CONFIG } from '../../data/site'

// 100% verified measurements directly extracted from the 5 Guangsuyun 2026-08-19 screenshots
const carrierComparison = [
  { region: '新加坡头部节点（SG01/05）', telecom: 42.75, mobile: 53.12, unicom: 41.85 },
  { region: '日本头部节点（JP01/08/09）', telecom: 49.38, mobile: 52.89, unicom: 34.50 },
  { region: '香港专线头部（HK07/16/19）', telecom: 42.57, mobile: 52.04, unicom: 35.93 },
  { region: '台湾代表节点（TW02/03）', telecom: 42.67, mobile: 51.92, unicom: 37.49 },
  { region: '美国头部节点（US01/02/07）', telecom: 34.85, mobile: 38.99, unicom: 22.17 },
]

const vlessSingleThread = [
  { group: '香港专线组（HK10）', avg: 424.21, peak: 479.08, udp: 'FullCone', note: 'HK18 峰值 500.78 MB/s' },
  { group: '美国组（US08）', avg: 370.94, peak: 468.16, udp: 'FullCone', note: '如实记录：US02 当次异常 1.60 KB/s' },
  { group: '新加坡组（SG06）', avg: 315.87, peak: 345.28, udp: 'FullCone', note: '10 节点均速 219–315 MB/s' },
  { group: '台湾组（TW01）', avg: 126.35, peak: 176.41, udp: 'FullCone', note: '部分节点 RestrictedCone/Unknown' },
  { group: '日本组（JP07）', avg: 102.33, peak: 116.00, udp: 'FullCone', note: '10 节点稳定在 98–104 MB/s' },
]

const unlockMatrix = [
  { region: '新加坡组 (SG01–10)', yt: '部分送中/解锁(SG)', nf: '解锁 (SG)', dp: '解锁 (SG/US)', openai: '解锁 (SG)', gemini: '解锁 (SG)', tone: 'ok' },
  { region: '美国组 (US01–10)', yt: '解锁 (US/HK)', nf: '解锁 (US)', dp: '解锁 (US)', openai: '解锁 (US)', gemini: '当次失败', tone: 'ok' },
  { region: '日本组 (JP01–10)', yt: '解锁 (JP)', nf: '解锁 (JP)', dp: '解锁 (JP)', openai: '解锁 (JP)', gemini: '当次失败', tone: 'ok' },
  { region: '香港专线组 (HK01–20)', yt: '解锁 (HK)', nf: '解锁 (HK)', dp: '解锁 (HK)', openai: 'SS仅APP / VLESS解锁(US/JP)', gemini: '当次失败', tone: 'warn' },
  { region: '台湾组 (TW01–10)', yt: '部分送中 / 解锁(US)', nf: '解锁 (TW/GB)', dp: 'SS失败 / VLESS解锁', openai: '解锁 (US/TW)', gemini: '当次失败', tone: 'warn' },
  { region: '马来西亚 / 土耳其', yt: '解锁 (MY/TR)', nf: '解锁 (HK/TR)', dp: '马解锁 / 土失败', openai: '解锁 (MY/TR)', gemini: '解锁 (MY/TR)', tone: 'ok' },
]

const maxVal = 60
</script>

<template>
  <div class="obs-card">
    <div class="obs-header">
      <div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">
          <span class="obs-tag obs-tag-ok">2026-08-19 五图实测数据提炼</span>
          <span class="obs-tag">三网对照 · VLESS单线程 · AI/流媒体矩阵</span>
        </div>
        <h3 class="obs-title">光速云网络观测面板（三网 2Gbps 对照 + 9Gbps 单线程 + 解锁矩阵）</h3>
        <div class="obs-sub">
          所有数据直接提取自 2026-08-19 归档原始截图（长沙电信 / 广西移动 / 河北联通 6线程 Shadowsocks + 珠海联通 9Gbps 单线程 VLESS），零基线绘制。
        </div>
      </div>
    </div>

    <!-- SVG Zero-Baseline Bar Chart: 3-Carrier Comparison -->
    <div class="obs-panel" style="margin-bottom:16px">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px">
        <strong style="font-size:14px;color:#f1f5f9">01. 三大运营商同日 6 线程平均吞吐对照（单位：MB/s，0 基线）</strong>
        <div style="display:flex;gap:14px;font-size:12px;color:#b3c0d1">
          <span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#38bdf8;margin-right:4px"></span>长沙电信</span>
          <span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#54c6a0;margin-right:4px"></span>广西移动</span>
          <span><span style="display:inline-block;width:10px;height:10px;border-radius:2px;background:#e7b96b;margin-right:4px"></span>河北联通</span>
        </div>
      </div>

      <svg viewBox="0 0 760 270" width="760" height="270" role="img" aria-label="光速云长沙电信、广西移动、河北联通平均速度对比条形图" style="width:100%;height:auto;display:block">
        <line x1="210" y1="10" x2="210" y2="245" stroke="#334155" stroke-width="1" />
        <line x1="380" y1="10" x2="380" y2="245" stroke="#29374b" stroke-dasharray="3,3" stroke-width="1" />
        <line x1="550" y1="10" x2="550" y2="245" stroke="#29374b" stroke-dasharray="3,3" stroke-width="1" />
        <line x1="720" y1="10" x2="720" y2="245" stroke="#29374b" stroke-dasharray="3,3" stroke-width="1" />
        <text x="210" y="262" fill="#b3c0d1" font-size="11" text-anchor="middle">0 MB/s</text>
        <text x="380" y="262" fill="#b3c0d1" font-size="11" text-anchor="middle">20 MB/s</text>
        <text x="550" y="262" fill="#b3c0d1" font-size="11" text-anchor="middle">40 MB/s</text>
        <text x="720" y="262" fill="#b3c0d1" font-size="11" text-anchor="middle">60 MB/s</text>

        <g v-for="(row, i) in carrierComparison" :key="row.region" :transform="`translate(0, ${14 + i * 46})`">
          <text x="200" y="21" fill="#e2e8f0" font-size="12" text-anchor="end">{{ row.region }}</text>
          <rect x="210" y="2" :width="(row.telecom / maxVal) * 510" height="9" rx="2" fill="#38bdf8" />
          <text :x="215 + (row.telecom / maxVal) * 510" y="10" fill="#bae6fd" font-size="10.5">{{ row.telecom }}</text>
          <rect x="210" y="14" :width="(row.mobile / maxVal) * 510" height="9" rx="2" fill="#54c6a0" />
          <text :x="215 + (row.mobile / maxVal) * 510" y="22" fill="#a7f3d0" font-size="10.5">{{ row.mobile }}</text>
          <rect x="210" y="26" :width="(row.unicom / maxVal) * 510" height="9" rx="2" fill="#e7b96b" />
          <text :x="215 + (row.unicom / maxVal) * 510" y="34" fill="#fde68a" font-size="10.5">{{ row.unicom }}</text>
        </g>
      </svg>
    </div>

    <!-- VLESS 9Gbps Single-Thread Table + Unlock Matrix -->
    <div class="ct-grid-2">
      <div class="obs-panel">
        <div style="font-size:14px;font-weight:700;color:#f1f5f9;margin-bottom:10px">02. VLESS 单线程极限吞吐（珠海联通 9Gbps）</div>
        <div class="obs-table-wrap">
          <table class="obs-table">
            <thead>
              <tr>
                <th>区域代表节点</th>
                <th>均速 (MB/s)</th>
                <th>峰值 (MB/s)</th>
                <th>UDP / 备注</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="r in vlessSingleThread" :key="r.group">
                <td>{{ r.group }}</td>
                <td class="obs-num" style="color:#54c6a0;font-weight:700">{{ r.avg.toFixed(2) }}</td>
                <td class="obs-num">{{ r.peak.toFixed(2) }}</td>
                <td style="font-size:12px;color:#b3c0d1">{{ r.udp }} · {{ r.note }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <div class="obs-panel">
        <div style="font-size:14px;font-weight:700;color:#f1f5f9;margin-bottom:10px">03. 流媒体与 AI 解锁分区状态（2026-08-19 实测）</div>
        <div class="obs-table-wrap">
          <table class="obs-table">
            <thead>
              <tr>
                <th>节点区域</th>
                <th>Netflix</th>
                <th>Disney+</th>
                <th>OpenAI</th>
                <th>Gemini</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="u in unlockMatrix" :key="u.region">
                <td>{{ u.region }}</td>
                <td style="color:#54c6a0">{{ u.nf }}</td>
                <td>{{ u.dp }}</td>
                <td style="color:#54c6a0">{{ u.openai }}</td>
                <td :style="u.gemini.includes('解锁') ? 'color:#54c6a0' : 'color:#f08b94'">{{ u.gemini }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <div class="obs-foot">
      <span>说明：以上为 2026-08-19 单日实测样本统计，1 MB/s = 8 Mbps；不代表全天候或未来承诺，部分节点异常值（如 US02 1.60 KB/s、德国01 43.08 KB/s）已完整记录。</span>
      <span class="obs-watermark">制图：{{ SITE_CONFIG.brandName }} · {{ SITE_CONFIG.domain }}</span>
    </div>
  </div>
</template>
