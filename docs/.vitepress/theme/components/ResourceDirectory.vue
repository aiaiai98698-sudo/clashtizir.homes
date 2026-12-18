<script setup lang="ts">
import { computed, ref } from 'vue'
import { FREE_RESOURCES } from '../../data/resources-store'

const activeCat = ref('全部')
const query = ref('')

const categories = computed(() => ['全部', ...Array.from(new Set(FREE_RESOURCES.map((r) => r.category)))])

const filtered = computed(() =>
  FREE_RESOURCES.filter((r) => {
    if (activeCat.value !== '全部' && r.category !== activeCat.value) return false
    if (query.value.trim()) {
      const q = query.value.trim().toLowerCase()
      if (!`${r.name} ${r.provider} ${r.category} ${r.intro} ${r.freeType}`.toLowerCase().includes(q)) return false
    }
    return true
  })
)
</script>

<template>
  <div>
    <div class="ct-toolbar">
      <input v-model="query" class="ct-input" style="flex:1;min-width:200px" type="search" placeholder="搜索 48 项免费网络检测、SEO 工具、建站托管、开源软件..." aria-label="搜索免费资源" />
      <span style="font-size:13px;color:#64748b">命中 <strong class="tabular-nums">{{ filtered.length }}</strong> / {{ FREE_RESOURCES.length }}</span>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:18px">
      <button v-for="c in categories" :key="c" type="button" class="ct-pill" :class="{ active: activeCat === c }" @click="activeCat = c">{{ c }}</button>
    </div>

    <div class="ct-grid-2">
      <article v-for="r in filtered" :key="r.code" class="ct-card" style="display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px">
            <span class="ct-badge ct-badge-teal">{{ r.code }} · {{ r.freeType }}</span>
            <span style="font-size:12px;color:#64748b">{{ r.platform }}</span>
          </div>
          <h3 style="margin:0 0 6px;font-size:17px;color:#0f172a">{{ r.name }}</h3>
          <p style="margin:0 0 8px;font-size:13.5px;color:#475569;line-height:1.6">{{ r.intro }}</p>
          <div style="font-size:12px;color:#64748b;background:#f8fafc;border-radius:8px;padding:8px 10px">
            <strong>使用条件与限制：</strong>{{ r.limitations }}
          </div>
        </div>
        <div style="margin-top:10px;padding-top:8px;border-top:1px solid #f1f5f9;display:flex;justify-content:space-between;align-items:center">
          <a v-if="r.officialUrl" :href="r.officialUrl" target="_blank" rel="noopener noreferrer" class="ct-btn ct-btn-outline ct-btn-sm">前往官方入口 ↗</a>
          <span style="font-size:12px;color:#64748b">{{ r.provider }}</span>
        </div>
      </article>
    </div>
  </div>
</template>
