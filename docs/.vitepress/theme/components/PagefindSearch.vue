<script setup lang="ts">
import { onMounted, ref, watch } from 'vue'
import { BRANDS } from '../../data/brands-store'
import { CLIENTS } from '../../data/clients-store'

interface SearchHit {
  url: string
  title: string
  excerpt: string
  section: string
}

const query = ref('')
const activeSection = ref('全部')
const hits = ref<SearchHit[]>([])
const loading = ref(false)
const pagefindReady = ref(false)
let pf: any = null

const sections = ['全部', '机场品牌', '实测与排行', 'Clash 客户端', '教程与网络', 'AI 与资源']

function inferSection(url: string): string {
  if (url.startsWith('/brands/')) return '机场品牌'
  if (url.startsWith('/benchmarks/') || url.startsWith('/rankings/') || url.startsWith('/prices/')) return '实测与排行'
  if (url.startsWith('/clients/')) return 'Clash 客户端'
  if (url.startsWith('/guides/') || url.startsWith('/network/') || url.startsWith('/risk/')) return '教程与网络'
  if (url.startsWith('/ai/') || url.startsWith('/resources/')) return 'AI 与资源'
  return '其他'
}

onMounted(async () => {
  try {
    const pfPath = '/pagefind/pagefind.js'
    pf = await import(/* @vite-ignore */ pfPath)
    if (pf?.init) await pf.init()
    pagefindReady.value = true
  } catch {
    pagefindReady.value = false
  }
})

async function runSearch() {
  const q = query.value.trim()
  if (!q) {
    hits.value = []
    return
  }
  loading.value = true
  try {
    if (pf && pagefindReady.value) {
      const res = await pf.search(q)
      const items = await Promise.all(res.results.slice(0, 24).map((r: any) => r.data()))
      hits.value = items
        .map((d: any) => ({
          url: d.url,
          title: d.meta?.title || d.url,
          excerpt: d.excerpt || '',
          section: inferSection(d.url),
        }))
        .filter((h: SearchHit) => activeSection.value === '全部' || h.section === activeSection.value)
    } else {
      // Fallback client-side quick index when running VitePress dev before postbuild
      const ql = q.toLowerCase()
      const local: SearchHit[] = []
      for (const b of BRANDS) {
        if (`${b.name} ${b.summary} ${b.protocols.join(' ')}`.toLowerCase().includes(ql)) {
          local.push({ url: b.url, title: `${b.name} 品牌档案与套餐评测`, excerpt: b.summary.slice(0, 130), section: '机场品牌' })
        }
      }
      for (const c of CLIENTS) {
        if (`${c.name} ${c.core} ${c.intro}`.toLowerCase().includes(ql)) {
          local.push({ url: '/clients/', title: `${c.name}（${c.core} 客户端）`, excerpt: c.intro.slice(0, 130), section: 'Clash 客户端' })
        }
      }
      hits.value = local.filter((h) => activeSection.value === '全部' || h.section === activeSection.value).slice(0, 20)
    }
  } finally {
    loading.value = false
  }
}

watch([query, activeSection], () => {
  runSearch()
})
</script>

<template>
  <div>
    <div class="ct-toolbar">
      <input
        v-model="query"
        class="ct-input"
        style="flex:1;min-width:220px"
        type="search"
        placeholder="输入关键词全文检索（如 光速云、Clash Verge、IEPL、99元、VLESS、短剧、优惠码）..."
        aria-label="全站搜索"
      />
      <span class="ct-badge" :class="pagefindReady ? 'ct-badge-teal' : 'ct-badge-slate'">
        {{ pagefindReady ? 'Pagefind 静态全文索引已就绪' : '实时本地索引模式' }}
      </span>
    </div>

    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:18px">
      <button
        v-for="s in sections"
        :key="s"
        type="button"
        class="ct-pill"
        :class="{ active: activeSection === s }"
        @click="activeSection = s"
      >{{ s }}</button>
    </div>

    <div v-if="!query.trim()" class="ct-card" style="background:#f8fafc">
      <div style="font-weight:700;margin-bottom:8px;color:#0f172a">热门搜索词直达：</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px">
        <button
          v-for="kw in ['光速云', 'Clash Verge Rev', 'IEPL', 'VLESS', '不限时', '无忧链接', '优惠码', 'AI 短剧', '跑路避坑']"
          :key="kw"
          type="button"
          class="ct-pill"
          @click="query = kw"
        >{{ kw }}</button>
      </div>
    </div>

    <div v-else-if="loading" class="ct-card" style="text-align:center;color:#64748b">正在检索全站索引...</div>
    <div v-else-if="hits.length === 0" class="ct-card" style="text-align:center;color:#64748b">
      未找到与「{{ query }}」匹配的结果，建议缩短关键词或切换到「全部」分类。
    </div>
    <div v-else style="display:grid;gap:12px">
      <a
        v-for="h in hits"
        :key="h.url + h.title"
        :href="h.url"
        class="ct-card"
        style="text-decoration:none;color:inherit;display:block"
      >
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
          <strong style="font-size:16px;color:#1d4ed8">{{ h.title }}</strong>
          <span class="ct-badge ct-badge-slate">{{ h.section }}</span>
        </div>
        <div style="font-size:13.5px;color:#475569;line-height:1.65" v-html="h.excerpt"></div>
        <div style="margin-top:6px;font-size:12px;color:#94a3b8;font-family:var(--vp-font-family-mono)">{{ h.url }}</div>
      </a>
    </div>
  </div>
</template>
