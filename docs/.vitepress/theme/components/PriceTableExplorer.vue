<script setup lang="ts">
import { computed, ref } from 'vue'
import { SITE_CONFIG } from '../../data/site'
import { PLANS } from '../../data/plans-store'

const query = ref('')
const cycle = ref('all')
const sortBy = ref<'rank' | 'price' | 'monthlyEq' | 'costPerGb'>('rank')

const rows = computed(() => {
  const list = PLANS.filter((p) => {
    if (cycle.value !== 'all' && p.billingCycle !== cycle.value) return false
    if (query.value.trim()) {
      const q = query.value.trim().toLowerCase()
      if (!`${p.brandName} ${p.name} ${p.priceRaw} ${p.trafficRaw}`.toLowerCase().includes(q)) return false
    }
    return true
  })

  if (sortBy.value === 'price') return [...list].sort((a, b) => (a.price ?? 99999) - (b.price ?? 99999))
  if (sortBy.value === 'monthlyEq') return [...list].sort((a, b) => (a.monthlyEquivalent ?? 99999) - (b.monthlyEquivalent ?? 99999))
  if (sortBy.value === 'costPerGb') return [...list].sort((a, b) => (a.costPerGb ?? 99999) - (b.costPerGb ?? 99999))
  return [...list].sort((a, b) => (a.brandRank ?? 99) - (b.brandRank ?? 99))
})
</script>

<template>
  <div>
    <div class="ct-toolbar">
      <input v-model="query" class="ct-input" style="flex:1;min-width:200px" type="search" placeholder="搜索品牌或套餐名（如 光速云、轻量版、不限时）..." aria-label="搜索套餐价格" />
      <select v-model="cycle" class="ct-select" aria-label="周期筛选">
        <option value="all">全部周期 ({{ PLANS.length }})</option>
        <option value="monthly">月付</option>
        <option value="quarterly">季付</option>
        <option value="half-yearly">半年付</option>
        <option value="yearly">年付</option>
        <option value="one-time">一次性不限时</option>
        <option value="free">免费档</option>
      </select>
      <select v-model="sortBy" class="ct-select" aria-label="排序字段">
        <option value="rank">按品牌展示序</option>
        <option value="price">按实付总价升序</option>
        <option value="monthlyEq">按月均折算升序</option>
        <option value="costPerGb">按每 GB 成本升序</option>
      </select>
      <span style="font-size:13px;color:#64748b">共 <strong class="tabular-nums">{{ rows.length }}</strong> 条</span>
    </div>

    <div style="overflow-x:auto">
      <table>
        <thead>
          <tr>
            <th>品牌</th>
            <th>套餐名称</th>
            <th>周期</th>
            <th>实付价格</th>
            <th>流量与周期</th>
            <th>月均折算</th>
            <th>名义元/GB</th>
            <th>链接</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="p in rows" :key="p.planId">
            <td><a :href="p.brandUrl"><strong>{{ p.brandName }}</strong></a></td>
            <td>{{ p.name }}</td>
            <td>{{ p.billingCycleLabel }}</td>
            <td class="tabular-nums"><strong>{{ p.priceRaw }}</strong></td>
            <td>{{ p.trafficRaw }} · {{ p.trafficPeriod }}</td>
            <td class="tabular-nums">{{ p.monthlyEquivalent !== null ? `¥${p.monthlyEquivalent.toFixed(2)}` : '待核实' }}</td>
            <td class="tabular-nums">{{ p.costPerGb !== null ? `¥${p.costPerGb.toFixed(3)}` : '待核实' }}</td>
            <td style="white-space:nowrap">
              <a :href="p.brandUrl" style="margin-right:8px">档案</a>
              <a v-if="p.affiliateUrl" :href="p.affiliateUrl" target="_blank" rel="nofollow sponsored noopener">注册↗</a>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="ct-disclosure">{{ SITE_CONFIG.affiliateDisclosure }}</div>
  </div>
</template>
