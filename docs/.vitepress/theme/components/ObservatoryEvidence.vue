<script setup lang="ts">
import { computed, ref } from 'vue'
import { SITE_CONFIG } from '../../data/site'
import { EVIDENCE } from '../../data/evidence-store'
import type { EvidenceRecord } from '../../data/types'

const props = defineProps<{
  brandId?: string
  limit?: number
  showFilter?: boolean
}>()

const activeCategory = ref('全部')
const query = ref('')
const modalItem = ref<EvidenceRecord | null>(null)

const baseItems = computed(() => {
  let list = props.brandId ? EVIDENCE.filter((e) => e.brandId === props.brandId) : EVIDENCE
  if (props.limit) list = list.slice(0, props.limit)
  return list
})

const categories = computed(() => {
  const set = new Set(baseItems.value.map((i) => i.category))
  return ['全部', ...Array.from(set)]
})

const filtered = computed(() => {
  return baseItems.value.filter((item) => {
    if (activeCategory.value !== '全部' && item.category !== activeCategory.value) return false
    if (query.value.trim()) {
      const q = query.value.trim().toLowerCase()
      const hay = `${item.brandName} ${item.title} ${item.protocol} ${item.backend}`.toLowerCase()
      if (!hay.includes(q)) return false
    }
    return true
  })
})
</script>

<template>
  <div>
    <div v-if="showFilter" class="ct-toolbar">
      <input
        v-model="query"
        class="ct-input"
        style="flex:1;min-width:200px"
        type="search"
        placeholder="搜索品牌名、协议（VLESS/Shadowsocks）或测试后端..."
        aria-label="搜索实测证据"
      />
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        <button
          v-for="cat in categories"
          :key="cat"
          type="button"
          class="ct-pill"
          :class="{ active: activeCategory === cat }"
          @click="activeCategory = cat"
        >{{ cat }}</button>
      </div>
    </div>

    <div v-if="filtered.length === 0" class="ct-card" style="text-align:center;color:#64748b;padding:32px">
      未匹配到符合条件的实测快照，请清除筛选词重试。
    </div>

    <div v-for="item in filtered" :key="item.id" class="obs-card">
      <div class="obs-header">
        <div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:8px">
            <span class="obs-tag obs-tag-ok">{{ item.sourceLabel }}</span>
            <span class="obs-tag">{{ item.category }}</span>
            <span class="obs-tag obs-tag-muted">协议：{{ item.protocol }}</span>
            <span v-if="item.reviewNote" class="obs-tag obs-tag-warn">日期待复核</span>
          </div>
          <h3 class="obs-title">{{ item.title }}</h3>
          <div class="obs-sub">
            采集时间：{{ item.testedTimeCst }} ｜ 测试端：{{ item.backend }} ｜ 工具：{{ item.tool }} ｜ 节点：{{ item.nodeCount }}
          </div>
        </div>
        <a
          :href="`/brands/${item.brandId}/`"
          class="ct-btn ct-btn-sm"
          style="background:#1e2b40;color:#f1f5f9!important;border-color:#334155"
        >查看 {{ item.brandName }} 档案 →</a>
      </div>

      <div class="ct-grid-2" style="align-items:start">
        <div class="obs-panel">
          <div style="font-size:13px;font-weight:700;color:#54c6a0;margin-bottom:10px">实测截图核心观察（含异常值如实披露）</div>
          <ul style="margin:0;padding-left:18px;color:#e2e8f0;font-size:13.5px;line-height:1.7">
            <li v-for="(h, idx) in item.highlights" :key="idx" style="margin-bottom:6px">{{ h }}</li>
          </ul>
          <div class="obs-panel-2" style="margin-top:14px;font-size:12.5px;color:#b3c0d1;line-height:1.6">
            <strong style="color:#e7b96b">数据局限说明：</strong>{{ item.limitations }}
          </div>
          <div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px;align-items:center">
            <button
              type="button"
              class="ct-btn ct-btn-sm"
              style="background:#2563eb;color:#fff"
              @click="modalItem = item"
            >放大查看无损原图 ({{ item.width }}×{{ item.height }})</button>
            <span style="font-size:11.5px;color:#94a3b8">预览已启用 WebP 加速，点击加载无损原图</span>
          </div>
        </div>

        <div class="obs-img-frame" style="cursor:zoom-in" @click="modalItem = item">
          <img
            :src="item.thumbImage || item.image"
            :alt="`${item.brandName} ${item.category}原始测试截图（${item.testedDate}，${item.protocol}，${item.backend}）`"
            :width="item.thumbWidth || item.width"
            :height="item.thumbHeight || item.height"
            loading="lazy"
            decoding="async"
            style="max-height:420px;object-fit:contain;background:#0b1120"
          />
        </div>
      </div>

      <div class="obs-foot">
        <span>快照日期：{{ item.testedDate }} ｜ 原始 PNG/JPG 未裁切、未改写数值</span>
        <span class="obs-watermark">归档整理：{{ SITE_CONFIG.brandName }} · {{ SITE_CONFIG.domain }}</span>
      </div>
    </div>

    <div v-if="modalItem" class="ct-modal-backdrop" @click.self="modalItem = null">
      <div class="ct-modal-body">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:12px;margin-bottom:12px">
          <strong>{{ modalItem.title }}（无损原图 {{ modalItem.width }}×{{ modalItem.height }}）</strong>
          <button
            type="button"
            class="ct-btn ct-btn-sm"
            style="background:#334155;color:#fff"
            @click="modalItem = null"
          >关闭</button>
        </div>
        <img
          :src="modalItem.image"
          :alt="modalItem.title"
          :width="modalItem.width"
          :height="modalItem.height"
          style="width:100%;height:auto;border-radius:8px"
        />
        <div style="margin-top:10px;font-size:12px;color:#b3c0d1">
          {{ modalItem.testedTimeCst }} ｜ {{ modalItem.backend }} ｜ {{ modalItem.limitations }}
        </div>
      </div>
    </div>
  </div>
</template>
