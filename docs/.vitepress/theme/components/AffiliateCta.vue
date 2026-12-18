<script setup lang="ts">
import { ref } from 'vue'
import { SITE_CONFIG } from '../../data/site'

const props = defineProps<{
  brandName: string
  affiliateUrl: string | null
  promoCode?: string | null
  headline?: string
  note?: string
  detailUrl?: string
  compact?: boolean
}>()

const copied = ref(false)
function copyCode() {
  if (!props.promoCode || typeof navigator === 'undefined') return
  navigator.clipboard?.writeText(props.promoCode)
  copied.value = true
  setTimeout(() => { copied.value = false }, 2000)
}
</script>

<template>
  <div class="ct-card ct-card-featured" :style="compact ? 'padding:14px 16px' : ''">
    <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:12px">
      <div style="flex:1;min-width:220px">
        <div style="display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-bottom:6px">
          <span class="ct-badge ct-badge-primary">商业推广入口</span>
          <strong style="font-size:16px;color:#0f172a">{{ headline || `${brandName} 官方注册入口` }}</strong>
        </div>
        <p v-if="note" style="margin:0;font-size:13.5px;color:#475569;line-height:1.6">{{ note }}</p>
      </div>
      <div style="display:flex;flex-wrap:wrap;align-items:center;gap:10px">
        <button
          v-if="promoCode"
          type="button"
          class="ct-btn ct-btn-outline ct-btn-sm"
          @click="copyCode"
          :title="`点击复制优惠码 ${promoCode}`"
        >
          优惠码：<code style="font-weight:700;color:#1d4ed8">{{ promoCode }}</code>
          <span>{{ copied ? '已复制' : '复制' }}</span>
        </button>
        <a
          v-if="detailUrl"
          :href="detailUrl"
          class="ct-btn ct-btn-outline ct-btn-sm"
        >查看深度评测</a>
        <a
          v-if="affiliateUrl"
          :href="affiliateUrl"
          target="_blank"
          rel="nofollow sponsored noopener"
          class="ct-btn ct-btn-primary ct-btn-sm"
        >前往 {{ brandName }} 注册 →</a>
      </div>
    </div>
    <div style="margin-top:10px;padding-top:8px;border-top:1px dashed #cbd5e1;font-size:12px;color:#64748b;line-height:1.55">
      {{ SITE_CONFIG.affiliateDisclosure }}
    </div>
  </div>
</template>
