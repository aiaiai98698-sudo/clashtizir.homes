<script setup lang="ts">
import { computed, ref } from 'vue'
import { SITE_CONFIG } from '../../data/site'
import { BRANDS } from '../../data/brands-store'

const selectedIds = ref<string[]>(['guangsuyun', 'twilight', 'flycat', 'breezenet'])

function toggleBrand(id: string) {
  if (selectedIds.value.includes(id)) {
    if (selectedIds.value.length > 2) {
      selectedIds.value = selectedIds.value.filter((x) => x !== id)
    }
  } else if (selectedIds.value.length < 4) {
    selectedIds.value = [...selectedIds.value, id]
  }
}

const compared = computed(() =>
  selectedIds.value
    .map((id) => BRANDS.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b))
)
</script>

<template>
  <div>
    <div class="ct-card" style="background:#f8fafc;margin-bottom:18px">
      <div style="font-size:13.5px;font-weight:700;color:#0f172a;margin-bottom:10px">
        选择 2 至 4 家品牌进行并排对照（当前已选 {{ selectedIds.length }}/4）：
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        <button
          v-for="b in BRANDS"
          :key="b.id"
          type="button"
          class="ct-pill"
          :class="{ active: selectedIds.includes(b.id) }"
          @click="toggleBrand(b.id)"
        >#{{ String(b.rank).padStart(2, '0') }} {{ b.name }}</button>
      </div>
    </div>

    <div style="overflow-x:auto">
      <table>
        <thead>
          <tr>
            <th style="min-width:130px">对比维度</th>
            <th v-for="b in compared" :key="b.id" style="min-width:210px">
              <a :href="b.url">{{ b.name }}</a>
              <span class="ct-badge ct-badge-slate" style="margin-left:6px">{{ b.tierLabel }}</span>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td><strong>商业展示序</strong></td>
            <td v-for="b in compared" :key="b.id" class="tabular-nums">#{{ String(b.rank).padStart(2, '0') }}</td>
          </tr>
          <tr>
            <td><strong>最低实际月付</strong></td>
            <td v-for="b in compared" :key="b.id" class="tabular-nums">
              {{ b.minMonthlyActual !== null ? `¥${b.minMonthlyActual}/月` : '无独立月付/待核实' }}
            </td>
          </tr>
          <tr>
            <td><strong>最低年付折合月价</strong></td>
            <td v-for="b in compared" :key="b.id" class="tabular-nums">
              {{ b.minMonthlyEq !== null ? `约 ¥${b.minMonthlyEq}/月` : '见详情页' }}
            </td>
          </tr>
          <tr>
            <td><strong>收录套餐档数</strong></td>
            <td v-for="b in compared" :key="b.id" class="tabular-nums">{{ b.planCount }} 档（含不限时：{{ b.hasOneTime ? '是' : '否' }}）</td>
          </tr>
          <tr>
            <td><strong>实测截图证据</strong></td>
            <td v-for="b in compared" :key="b.id">
              <span v-if="b.hasMeasuredEvidence" class="ct-badge ct-badge-teal">已归档 {{ b.evidenceIds.length }} 份实测图</span>
              <span v-else class="ct-badge ct-badge-amber">尚未实测</span>
            </td>
          </tr>
          <tr>
            <td><strong>线路与协议资料</strong></td>
            <td v-for="b in compared" :key="b.id">{{ b.networkSummary }}</td>
          </tr>
          <tr>
            <td><strong>客户端与订阅条件</strong></td>
            <td v-for="b in compared" :key="b.id">{{ b.clientSummary }}</td>
          </tr>
          <tr>
            <td><strong>优惠码记录</strong></td>
            <td v-for="b in compared" :key="b.id"><code>{{ b.promoCode || '无记录' }}</code></td>
          </tr>
          <tr>
            <td><strong>核查限制与风险提示</strong></td>
            <td v-for="b in compared" :key="b.id" style="font-size:12.5px;color:#475569">{{ b.limitsSummary || '购买前核对实时在售套餐与协议兼容性' }}</td>
          </tr>
          <tr>
            <td><strong>深度档案与入口</strong></td>
            <td v-for="b in compared" :key="b.id">
              <div style="display:flex;flex-wrap:wrap;gap:6px">
                <a :href="b.url" class="ct-btn ct-btn-outline ct-btn-sm">深度评测</a>
                <a
                  v-if="b.affiliateUrl"
                  :href="b.affiliateUrl"
                  target="_blank"
                  rel="nofollow sponsored noopener"
                  class="ct-btn ct-btn-primary ct-btn-sm"
                >注册入口 ↗</a>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <div class="ct-disclosure">
      <strong>比较口径说明：</strong>本对比表严格基于原始资料与已归档测速快照，不因同价位推定同性能，亦不以未测品牌作速度名次。{{ SITE_CONFIG.affiliateDisclosure }}
    </div>
  </div>
</template>
