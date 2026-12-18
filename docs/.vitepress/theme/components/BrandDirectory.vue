<script setup lang="ts">
import { computed, ref } from 'vue'
import { SITE_CONFIG } from '../../data/site'
import { BRANDS } from '../../data/brands-store'

const props = defineProps<{
  initialFilter?: 'all' | 'featured' | 'measured' | 'budget' | 'iepl' | 'onetime'
}>()

const search = ref('')
const filterMode = ref(props.initialFilter || 'all')
const sortMode = ref<'rank' | 'monthly' | 'eq' | 'plans'>('rank')
const onlyClash = ref(false)

const filtered = computed(() => {
  let list = BRANDS.filter((b) => {
    if (filterMode.value === 'featured' && b.rank > 15) return false
    if (filterMode.value === 'measured' && !b.hasMeasuredEvidence) return false
    if (filterMode.value === 'budget' && !((b.minMonthlyEq !== null && b.minMonthlyEq <= 15) || (b.minMonthlyActual !== null && b.minMonthlyActual <= 20))) return false
    if (filterMode.value === 'iepl' && !(b.lineTypes.includes('IEPL') || b.lineTypes.includes('IPLC') || b.lineTypes.includes('专线'))) return false
    if (filterMode.value === 'onetime' && !b.hasOneTime) return false
    if (onlyClash.value && !b.clientTags.some((t) => t.includes('Clash') || t.includes('第三方'))) return false
    if (search.value.trim()) {
      const q = search.value.trim().toLowerCase()
      const hay = `${b.name} ${b.slug} ${b.infoGain} ${b.networkSummary} ${b.clientSummary} ${b.protocols.join(' ')} ${b.lineTypes.join(' ')}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })

  if (sortMode.value === 'monthly') {
    list = [...list].sort((a, b) => (a.minMonthlyActual ?? 9999) - (b.minMonthlyActual ?? 9999))
  } else if (sortMode.value === 'eq') {
    list = [...list].sort((a, b) => (a.minMonthlyEq ?? 9999) - (b.minMonthlyEq ?? 9999))
  } else if (sortMode.value === 'plans') {
    list = [...list].sort((a, b) => b.planCount - a.planCount)
  } else {
    list = [...list].sort((a, b) => a.rank - b.rank)
  }
  return list
})
</script>

<template>
  <div>
    <div class="ct-disclosure">
      <strong>排序与数据透明声明：</strong>默认顺序严格遵循本站指定商业展示序（#01 光速云起）；你可以通过下方筛选与排序按钮主动按价格、专线或实测证据重新排列。{{ SITE_CONFIG.affiliateDisclosure }}
    </div>

    <div class="ct-toolbar">
      <input
        v-model="search"
        class="ct-input"
        style="flex:1;min-width:210px"
        type="search"
        placeholder="搜索 34 家机场名称、协议（VLESS/Trojan）、IEPL 或关键词..."
        aria-label="搜索机场品牌"
      />
      <select v-model="sortMode" class="ct-select" aria-label="排序方式">
        <option value="rank">默认商业展示序（#01–#34）</option>
        <option value="monthly">按最低实际月付升序</option>
        <option value="eq">按最低年付折合月价升序</option>
        <option value="plans">按收录套餐档数降序</option>
      </select>
      <label style="display:inline-flex;align-items:center;gap:6px;font-size:13px;color:#334155;cursor:pointer">
        <input v-model="onlyClash" type="checkbox" /> 仅看支持 Clash/第三方订阅
      </label>
    </div>

    <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:18px;align-items:center">
      <button type="button" class="ct-pill" :class="{ active: filterMode === 'all' }" @click="filterMode = 'all'">全部收录 ({{ BRANDS.length }})</button>
      <button type="button" class="ct-pill" :class="{ active: filterMode === 'featured' }" @click="filterMode = 'featured'">重点推荐 (15)</button>
      <button type="button" class="ct-pill" :class="{ active: filterMode === 'measured' }" @click="filterMode = 'measured'">有实测截图 (18)</button>
      <button type="button" class="ct-pill" :class="{ active: filterMode === 'iepl' }" @click="filterMode = 'iepl'">IEPL / IPLC 专线</button>
      <button type="button" class="ct-pill" :class="{ active: filterMode === 'budget' }" @click="filterMode = 'budget'">低预算高性价比</button>
      <button type="button" class="ct-pill" :class="{ active: filterMode === 'onetime' }" @click="filterMode = 'onetime'">含不限时流量包</button>
      <span style="margin-left:auto;font-size:13px;color:#64748b">当前命中 <strong class="tabular-nums">{{ filtered.length }}</strong> 家</span>
    </div>

    <div v-if="filtered.length === 0" class="ct-card" style="text-align:center;padding:36px;color:#64748b">
      当前筛选条件下未找到匹配品牌，请放宽条件或清空搜索关键词。
    </div>

    <div class="ct-grid-2">
      <article
        v-for="b in filtered"
        :key="b.id"
        class="ct-card"
        :class="{ 'ct-card-featured': b.rank === 1 }"
        style="display:flex;flex-direction:column;justify-content:space-between"
      >
        <div>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:10px">
            <div style="display:flex;flex-wrap:wrap;gap:6px">
              <span class="ct-badge" :class="b.rank === 1 ? 'ct-badge-primary' : (b.rank <= 15 ? 'ct-badge-slate' : 'ct-badge-slate')">
                #{{ String(b.rank).padStart(2, '0') }} · {{ b.tierLabel }}
              </span>
              <span v-if="b.hasMeasuredEvidence" class="ct-badge ct-badge-teal">实测快照 ×{{ b.evidenceIds.length }}</span>
              <span v-else class="ct-badge ct-badge-amber">尚未实测</span>
            </div>
            <span style="font-size:12px;color:#64748b">更新：{{ b.updatedAt }}</span>
          </div>

          <h3 style="margin:0 0 6px;font-size:18px;color:#0f172a">
            <a :href="b.url" style="text-decoration:none;color:inherit">{{ b.name }}</a>
            <span v-if="b.promoCode" style="margin-left:8px;font-size:12px;font-weight:600;color:#1d4ed8">优惠码：{{ b.promoCode }}</span>
          </h3>

          <p style="margin:0 0 12px;font-size:13.5px;color:#475569;line-height:1.65">
            {{ b.summary.slice(0, 128) }}{{ b.summary.length > 128 ? '…' : '' }}
          </p>

          <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding:10px;background:#f8fafc;border-radius:10px;margin-bottom:12px;font-size:12.5px">
            <div>
              <div style="color:#64748b">最低实付月付</div>
              <strong class="tabular-nums" style="color:#0f172a">{{ b.minMonthlyActual !== null ? `¥${b.minMonthlyActual}/月` : '无/待核实' }}</strong>
            </div>
            <div>
              <div style="color:#64748b">年付折合参考</div>
              <strong class="tabular-nums" style="color:#0f172a">{{ b.minMonthlyEq !== null ? `约 ¥${b.minMonthlyEq}/月` : '见详情' }}</strong>
            </div>
            <div>
              <div style="color:#64748b">收录套餐档数</div>
              <strong class="tabular-nums" style="color:#0f172a">{{ b.planCount }} 档</strong>
            </div>
          </div>

          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">
            <span v-for="lt in b.lineTypes" :key="lt" class="ct-badge ct-badge-slate">{{ lt }}</span>
            <span v-for="pr in b.protocols" :key="pr" class="ct-badge ct-badge-slate">{{ pr }}</span>
            <span v-for="ct in b.clientTags.slice(0, 2)" :key="ct" class="ct-badge ct-badge-primary">{{ ct }}</span>
          </div>
        </div>

        <div style="display:flex;flex-wrap:wrap;gap:8px;padding-top:10px;border-top:1px solid #f1f5f9">
          <a :href="b.url" class="ct-btn ct-btn-outline ct-btn-sm" style="flex:1">完整档案与风险提示</a>
          <a
            v-if="b.affiliateUrl"
            :href="b.affiliateUrl"
            target="_blank"
            rel="nofollow sponsored noopener"
            class="ct-btn ct-btn-primary ct-btn-sm"
            style="flex:1"
          >前往注册（含推广）↗</a>
        </div>
      </article>
    </div>
  </div>
</template>
