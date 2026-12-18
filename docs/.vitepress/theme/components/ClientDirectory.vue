<script setup lang="ts">
import { computed, ref } from 'vue'
import { CLIENTS } from '../../data/clients-store'

const props = defineProps<{
  initialPlatform?: string
}>()

const platform = ref(props.initialPlatform || 'all')
const query = ref('')

const platformTabs = [
  { id: 'all', label: '全部平台 (28)' },
  { id: 'windows', label: 'Windows' },
  { id: 'macos', label: 'macOS' },
  { id: 'android', label: 'Android' },
  { id: 'ios', label: 'iOS / iPadOS' },
  { id: 'linux', label: 'Linux' },
  { id: 'openwrt', label: 'OpenWrt 软路由' },
]

const filtered = computed(() =>
  CLIENTS.filter((c) => {
    if (platform.value !== 'all' && !c.platforms.includes(platform.value)) return false
    if (query.value.trim()) {
      const q = query.value.trim().toLowerCase()
      if (!`${c.name} ${c.core} ${c.protocols} ${c.intro} ${c.platformsRaw}`.toLowerCase().includes(q)) return false
    }
    return true
  })
)
</script>

<template>
  <div>
    <div class="ct-toolbar">
      <input
        v-model="query"
        class="ct-input"
        style="flex:1;min-width:200px"
        type="search"
        placeholder="搜索客户端（Clash Verge Rev、FlClash、Shadowrocket、sing-box）或内核..."
        aria-label="搜索代理客户端"
      />
      <div style="display:flex;flex-wrap:wrap;gap:6px">
        <button
          v-for="t in platformTabs"
          :key="t.id"
          type="button"
          class="ct-pill"
          :class="{ active: platform === t.id }"
          @click="platform = t.id"
        >{{ t.label }}</button>
      </div>
    </div>

    <div class="ct-grid-2">
      <article v-for="c in filtered" :key="c.id" class="ct-card" style="display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px">
            <span class="ct-badge ct-badge-primary">#{{ String(c.order).padStart(2, '0') }} · {{ c.core }}</span>
            <span style="font-size:12px;color:#64748b">{{ c.platformsRaw }}</span>
          </div>
          <h3 style="margin:0 0 6px;font-size:17px;color:#0f172a">{{ c.name }}</h3>
          <p style="margin:0 0 10px;font-size:13.5px;color:#475569;line-height:1.65">{{ c.intro }}</p>
          <div style="font-size:12.5px;color:#334155;background:#f8fafc;border-radius:8px;padding:10px;display:grid;gap:4px">
            <div><strong>协议支持：</strong>{{ c.protocols }}</div>
            <div><strong>订阅兼容：</strong>{{ c.subscriptionSupport }}</div>
            <div><strong>价格与授权：</strong>{{ c.pricing }}</div>
            <div style="color:#64748b"><strong>注意限制：</strong>{{ c.limitations }}</div>
          </div>
        </div>
        <div style="margin-top:12px;display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;padding-top:10px;border-top:1px solid #f1f5f9">
          <a
            v-if="c.officialUrl"
            :href="c.officialUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="ct-btn ct-btn-outline ct-btn-sm"
          >查阅官方渠道 ↗</a>
          <span v-else style="font-size:12px;color:#64748b">请从官方应用商店或开源仓库核实</span>
          <a href="/brands/guangsuyun/" style="font-size:13px">搭配光速云订阅 →</a>
        </div>
      </article>
    </div>
  </div>
</template>
