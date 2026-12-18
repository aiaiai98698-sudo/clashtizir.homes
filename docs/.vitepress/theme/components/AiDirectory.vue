<script setup lang="ts">
import { computed, ref } from 'vue'
import { AI_TOOLS } from '../../data/ai-store'

const activeCat = ref('全部')
const query = ref('')

const categories = computed(() => ['全部', ...Array.from(new Set(AI_TOOLS.map((t) => t.category)))])

const filtered = computed(() =>
  AI_TOOLS.filter((t) => {
    if (activeCat.value !== '全部' && t.category !== activeCat.value) return false
    if (query.value.trim()) {
      const q = query.value.trim().toLowerCase()
      if (!`${t.name} ${t.provider} ${t.category} ${t.intro} ${t.keywords.join(' ')}`.toLowerCase().includes(q)) return false
    }
    return true
  })
)
</script>

<template>
  <div>
    <div class="ct-toolbar">
      <input v-model="query" class="ct-input" style="flex:1;min-width:200px" type="search" placeholder="搜索 45 款 AI 工具（ChatGPT、Claude、Cursor、Ollama、Runway）..." aria-label="搜索 AI 工具" />
      <span style="font-size:13px;color:#64748b">命中 <strong class="tabular-nums">{{ filtered.length }}</strong> 款</span>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:18px">
      <button v-for="c in categories" :key="c" type="button" class="ct-pill" :class="{ active: activeCat === c }" @click="activeCat = c">{{ c }}</button>
    </div>

    <div class="ct-grid-2">
      <article v-for="t in filtered" :key="t.code" class="ct-card" style="display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px">
            <span class="ct-badge ct-badge-primary">{{ t.code }} · {{ t.category }}</span>
            <span style="font-size:12px;color:#64748b">{{ t.provider }}</span>
          </div>
          <h3 style="margin:0 0 6px;font-size:17px;color:#0f172a">{{ t.name }}</h3>
          <p style="margin:0 0 10px;font-size:13.5px;color:#475569;line-height:1.65">{{ t.intro }}</p>
          <div style="font-size:12px;color:#64748b;background:#f8fafc;border-radius:8px;padding:8px 10px">
            核验口径：{{ t.status }}（资料整理：{{ t.updatedAt }}）
          </div>
        </div>
        <div style="margin-top:12px;padding-top:10px;border-top:1px solid #f1f5f9;display:flex;justify-content:space-between;align-items:center;gap:8px">
          <a v-if="t.officialUrl" :href="t.officialUrl" target="_blank" rel="noopener noreferrer" class="ct-btn ct-btn-outline ct-btn-sm">官方入口 ↗</a>
          <span style="font-size:12px;color:#64748b">地区与账户资格以官方为准</span>
        </div>
      </article>
    </div>
  </div>
</template>
