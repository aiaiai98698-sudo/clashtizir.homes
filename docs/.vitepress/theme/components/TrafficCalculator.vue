<script setup lang="ts">
import { computed, ref } from 'vue'
import { SITE_CONFIG } from '../../data/site'
import { PLANS } from '../../data/plans-store'

const video1080Hours = ref(1.5)
const video4kHours = ref(0.5)
const aiWebHours = ref(3)
const extraDownloadGb = ref(15)
const devices = ref(2)

const monthlyGb = computed(() => {
  // Transparent standard bandwidth estimates: 1080p ~ 2.2 GB/hr, 4K ~ 7.0 GB/hr, AI/web/docs ~ 0.15 GB/hr
  const daily = video1080Hours.value * 2.2 + video4kHours.value * 7.0 + aiWebHours.value * 0.15
  const base = daily * 30 + extraDownloadGb.value
  const deviceFactor = 1 + (devices.value - 1) * 0.15
  return Math.round(base * deviceFactor)
})

const recommendedMonthly = computed(() =>
  PLANS.filter((p) => (p.billingCycle === 'monthly' || p.billingCycle === 'yearly') && p.trafficGb && p.trafficGb >= monthlyGb.value)
    .sort((a, b) => (a.monthlyEquivalent ?? 999) - (b.monthlyEquivalent ?? 999))
    .slice(0, 6)
)

const oneTimeEstimates = computed(() =>
  PLANS.filter((p) => p.billingCycle === 'one-time' && p.trafficGb && p.trafficGb > 0 && p.price !== null)
    .slice(0, 6)
    .map((p) => ({
      ...p,
      estMonths: monthlyGb.value > 0 ? (p.trafficGb! / monthlyGb.value).toFixed(1) : '—',
    }))
)
</script>

<template>
  <div>
    <div class="ct-grid-2" style="margin-bottom:20px">
      <div class="ct-card">
        <h3 style="margin-top:0">输入你的日常使用强度</h3>
        <div style="display:grid;gap:14px">
          <label style="font-size:13.5px;color:#334155">
            每日 1080P 流媒体（YouTube/Netflix）：<strong class="tabular-nums">{{ video1080Hours }} 小时/天</strong>（约 2.2GB/h）
            <input v-model.number="video1080Hours" type="range" min="0" max="8" step="0.5" style="width:100%" />
          </label>
          <label style="font-size:13.5px;color:#334155">
            每日 4K 超清流媒体：<strong class="tabular-nums">{{ video4kHours }} 小时/天</strong>（约 7.0GB/h）
            <input v-model.number="video4kHours" type="range" min="0" max="6" step="0.5" style="width:100%" />
          </label>
          <label style="font-size:13.5px;color:#334155">
            每日 AI 对话 / 资料查阅 / 办公：<strong class="tabular-nums">{{ aiWebHours }} 小时/天</strong>（约 0.15GB/h）
            <input v-model.number="aiWebHours" type="range" min="0" max="12" step="0.5" style="width:100%" />
          </label>
          <label style="font-size:13.5px;color:#334155">
            每月额外文件/模型/镜像下载：<strong class="tabular-nums">{{ extraDownloadGb }} GB/月</strong>
            <input v-model.number="extraDownloadGb" type="range" min="0" max="300" step="5" style="width:100%" />
          </label>
          <label style="font-size:13.5px;color:#334155">
            同时常用设备数：<strong class="tabular-nums">{{ devices }} 台</strong>
            <input v-model.number="devices" type="range" min="1" max="6" step="1" style="width:100%" />
          </label>
        </div>
      </div>

      <div class="obs-card" style="margin:0;display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <span class="obs-tag obs-tag-ok" style="margin-bottom:10px">透明公式估算结果</span>
          <div style="font-size:13px;color:#b3c0d1;margin-top:8px">预计月度总流量需求（含 15%/台多设备冗余）</div>
          <div class="obs-num" style="font-size:44px;font-weight:800;color:#38bdf8;line-height:1.15;margin:8px 0">
            {{ monthlyGb }} GB / 月
          </div>
          <p style="font-size:13px;color:#cbd5e1;line-height:1.65">
            <template v-if="monthlyGb <= 70">属于<strong>轻度办公与 AI 查阅用户</strong>，年付轻量档（如光速云 99元/年 69GB/月）或一次性不限时流量包即可覆盖。</template>
            <template v-else-if="monthlyGb <= 180">属于<strong>日常综合与高清视频用户</strong>，建议优先看 150GB–200GB 月付主力档（如光速云极速版 25元/月 168GB）。</template>
            <template v-else>属于<strong>重度 4K 与多设备大流量用户</strong>，建议优先选择 300GB–900GB 以上月付档位，并注意核对节点倍率。</template>
          </p>
        </div>
        <div class="obs-panel-2" style="font-size:12px;color:#b3c0d1;line-height:1.6">
          估算公式透明公开：一次性流量包预计可用月数 = 套餐总流量 ÷ 预计月用量，仅为数学估算，不代表服务期限承诺。
        </div>
      </div>
    </div>

    <h3>符合 ≥ {{ monthlyGb }} GB/月 需求的低折算成本套餐</h3>
    <div style="overflow-x:auto">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>周期</th>
            <th>实付价格</th>
            <th>流量</th>
            <th>月均折算</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in recommendedMonthly" :key="p.planId">
            <td><a :href="p.brandUrl"><strong>{{ p.brandName }}</strong></a></td>
            <td>{{ p.name }}</td>
            <td>{{ p.billingCycleLabel }}</td>
            <td class="tabular-nums">{{ p.priceRaw }}</td>
            <td>{{ p.trafficRaw }} · {{ p.trafficPeriod }}</td>
            <td class="tabular-nums">{{ p.monthlyEquivalent !== null ? `¥${p.monthlyEquivalent.toFixed(2)}` : '见详情' }}</td>
            <td>
              <a :href="p.brandUrl">评测</a>
              <a v-if="p.affiliateUrl" :href="p.affiliateUrl" target="_blank" rel="nofollow sponsored noopener" style="margin-left:8px">注册↗</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <h3>一次性不限时流量包预计可用时长（按 {{ monthlyGb }} GB/月 估算）</h3>
    <div style="overflow-x:auto">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>不限时套餐</th>
            <th>实付总价</th>
            <th>总额流量</th>
            <th>名义元/GB</th>
            <th>预计可用月数（估算）</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in oneTimeEstimates" :key="p.planId">
            <td><a :href="p.brandUrl"><strong>{{ p.brandName }}</strong></a></td>
            <td>{{ p.name }}</td>
            <td class="tabular-nums">{{ p.priceRaw }}</td>
            <td class="tabular-nums">{{ p.trafficRaw }}</td>
            <td class="tabular-nums">{{ p.costPerGb !== null ? `¥${p.costPerGb.toFixed(3)}` : '—' }}</td>
            <td class="tabular-nums"><strong>约 {{ p.estMonths }} 个月</strong></td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="ct-disclosure">{{ SITE_CONFIG.affiliateDisclosure }}</div>
  </div>
</template>
