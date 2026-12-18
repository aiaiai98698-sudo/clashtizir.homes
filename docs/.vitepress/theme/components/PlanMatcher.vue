<script setup lang="ts">
import { computed, ref } from 'vue'
import { SITE_CONFIG } from '../../data/site'
import { PLANS } from '../../data/plans-store'

const maxMonthlyBudget = ref<number>(30)
const cyclePref = ref<'all' | 'monthly' | 'yearly' | 'one-time'>('all')
const minTraffic = ref<number>(60)
const onlyMeasured = ref<boolean>(false)
const sortBy = ref<'rank' | 'monthlyEq' | 'costPerGb'>('rank')

const matched = computed(() => {
  const list = PLANS.filter((p) => {
    if (cyclePref.value !== 'all' && p.billingCycle !== cyclePref.value) return false
    if (onlyMeasured.value && !p.hasMeasuredEvidence) return false
    if (minTraffic.value > 0 && p.trafficGb !== null && p.trafficGb < minTraffic.value) return false
    if (maxMonthlyBudget.value < 999) {
      if (p.billingCycle === 'one-time') {
        if (p.price !== null && p.price > maxMonthlyBudget.value * 6) return false
      } else {
        const eff = p.monthlyEquivalent ?? p.price
        if (eff !== null && eff > maxMonthlyBudget.value) return false
      }
    }
    return true
  })

  if (sortBy.value === 'monthlyEq') {
    return [...list].sort((a, b) => (a.monthlyEquivalent ?? a.price ?? 9999) - (b.monthlyEquivalent ?? b.price ?? 9999)).slice(0, 30)
  }
  if (sortBy.value === 'costPerGb') {
    return [...list].sort((a, b) => (a.costPerGb ?? 9999) - (b.costPerGb ?? 9999)).slice(0, 30)
  }
  return [...list].sort((a, b) => (a.brandRank ?? 99) - (b.brandRank ?? 99)).slice(0, 30)
})
</script>

<template>
  <div>
    <div class="ct-card" style="background:#f8fafc;margin-bottom:18px">
      <div class="ct-grid-4">
        <div>
          <label style="display:block;font-size:12.5px;font-weight:600;color:#334155;margin-bottom:6px">月均预算上限（CNY）</label>
          <select v-model.number="maxMonthlyBudget" class="ct-select" style="width:100%">
            <option :value="15">≤ ¥15 / 月（入门/年付折算）</option>
            <option :value="30">≤ ¥30 / 月（主流性价比）</option>
            <option :value="60">≤ ¥60 / 月（大流量/高阶）</option>
            <option :value="999">不限预算（含旗舰/定制）</option>
          </select>
        </div>
        <div>
          <label style="display:block;font-size:12.5px;font-weight:600;color:#334155;margin-bottom:6px">计费周期偏好</label>
          <select v-model="cyclePref" class="ct-select" style="width:100%">
            <option value="all">全部周期</option>
            <option value="monthly">仅看实际月付（低试错风险）</option>
            <option value="yearly">年付档位（低折合月价）</option>
            <option value="one-time">一次性不限时流量包</option>
          </select>
        </div>
        <div>
          <label style="display:block;font-size:12.5px;font-weight:600;color:#334155;margin-bottom:6px">最低流量需求（GB）</label>
          <select v-model.number="minTraffic" class="ct-select" style="width:100%">
            <option :value="0">不限流量</option>
            <option :value="60">≥ 60 GB</option>
            <option :value="100">≥ 100 GB</option>
            <option :value="150">≥ 150 GB</option>
            <option :value="300">≥ 300 GB（视频/重度）</option>
          </select>
        </div>
        <div>
          <label style="display:block;font-size:12.5px;font-weight:600;color:#334155;margin-bottom:6px">结果排序方式</label>
          <select v-model="sortBy" class="ct-select" style="width:100%">
            <option value="rank">按品牌展示序</option>
            <option value="monthlyEq">按月均折算成本升序</option>
            <option value="costPerGb">按名义每 GB 单价升序</option>
          </select>
        </div>
      </div>

      <div style="margin-top:12px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:10px">
        <label style="display:inline-flex;align-items:center;gap:6px;font-size:13px;color:#334155;cursor:pointer">
          <input v-model="onlyMeasured" type="checkbox" /> 仅显示拥有 2026 原始测速/解锁截图的品牌
        </label>
        <span style="font-size:13px;color:#475569">
          已匹配 <strong class="tabular-nums" style="color:#1d4ed8">{{ matched.length }}</strong> 档套餐（最多展示前 30 档）
        </span>
      </div>
    </div>

    <div class="ct-disclosure">
      <strong>计算口径说明：</strong>年付折合月价 = 已知年付实付总额 ÷ 12（并非允许按月扣费）；名义每 GB 单价按周期明确可用总流量核算，缺少实付总价或流量周期时留空不臆测。{{ SITE_CONFIG.affiliateDisclosure }}
    </div>

    <div style="overflow-x:auto">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>周期</th>
            <th>实付价格</th>
            <th>流量与重置</th>
            <th>月均折算</th>
            <th>名义元/GB</th>
            <th>实测证据</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in matched" :key="p.planId">
            <td><a :href="p.brandUrl"><strong>{{ p.brandName }}</strong></a></td>
            <td>{{ p.name }}</td>
            <td><span class="ct-badge ct-badge-slate">{{ p.billingCycleLabel }}</span></td>
            <td class="tabular-nums"><strong>{{ p.priceRaw }}</strong></td>
            <td>{{ p.trafficRaw }} · {{ p.trafficPeriod }}</td>
            <td class="tabular-nums">{{ p.monthlyEquivalent !== null ? `¥${p.monthlyEquivalent.toFixed(2)}` : '待核实' }}</td>
            <td class="tabular-nums">{{ p.costPerGb !== null ? `¥${p.costPerGb.toFixed(3)}` : '待核实' }}</td>
            <td>
              <span v-if="p.hasMeasuredEvidence" class="ct-badge ct-badge-teal">有原图</span>
              <span v-else class="ct-badge ct-badge-amber">尚未实测</span>
            </td>
            <td style="white-space:nowrap">
              <a :href="p.brandUrl" style="margin-right:8px">档案</a>
              <a
                v-if="p.affiliateUrl"
                :href="p.affiliateUrl"
                target="_blank"
                rel="nofollow sponsored noopener"
              >注册↗</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>
