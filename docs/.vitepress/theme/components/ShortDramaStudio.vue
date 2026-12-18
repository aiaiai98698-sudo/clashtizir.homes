<script setup lang="ts">
import { computed, ref } from 'vue'
import { SHORT_DRAMA_TOOLS } from '../../data/short-drama-store'

const activeCat = ref('全部')
const query = ref('')

// Transparent Short Drama Production Cost Calculator (inputs strictly user-controlled)
const episodes = ref(10)
const shotsPerEp = ref(24)
const retryMultiplier = ref(2.2)
const imageUnitCost = ref(0.15)
const videoUnitCost = ref(1.8)
const audioPerEp = ref(4)
const monthlySubCost = ref(220)
const humanHours = ref(25)
const hourlyRate = ref(0)

const totalShots = computed(() => Math.round(episodes.value * shotsPerEp.value))
const effectiveGenerations = computed(() => Math.round(totalShots.value * retryMultiplier.value))
const imageCost = computed(() => effectiveGenerations.value * imageUnitCost.value)
const videoCost = computed(() => effectiveGenerations.value * videoUnitCost.value)
const audioCost = computed(() => episodes.value * audioPerEp.value)
const laborCost = computed(() => humanHours.value * hourlyRate.value)
const grandTotal = computed(() => imageCost.value + videoCost.value + audioCost.value + monthlySubCost.value + laborCost.value)
const perEpisode = computed(() => (episodes.value > 0 ? grandTotal.value / episodes.value : 0))

const categories = computed(() => ['全部', ...Array.from(new Set(SHORT_DRAMA_TOOLS.map((t) => t.category)))])

const filtered = computed(() =>
  SHORT_DRAMA_TOOLS.filter((t) => {
    if (activeCat.value !== '全部' && t.category !== activeCat.value) return false
    if (query.value.trim()) {
      const q = query.value.trim().toLowerCase()
      if (!`${t.name} ${t.category} ${t.productType} ${t.positioning}`.toLowerCase().includes(q)) return false
    }
    return true
  })
)
</script>

<template>
  <div>
    <!-- Transparent Cost Calculator -->
    <div class="obs-card" style="margin-top:8px">
      <div class="obs-header">
        <div>
          <span class="obs-tag obs-tag-warn" style="margin-bottom:6px">估算公式工具 · 非官方实时报价</span>
          <h3 class="obs-title">AI 短剧 / 漫剧制作成本透明估算器</h3>
          <div class="obs-sub">所有单价与抽卡重试倍率均由你按实际工具积分口径输入；公式公开透明，假设值仅作预算参考。</div>
        </div>
      </div>

      <div class="ct-grid-2">
        <div class="obs-panel" style="display:grid;gap:10px;font-size:13px">
          <div class="ct-grid-2" style="gap:10px">
            <label>总集数：<input v-model.number="episodes" type="number" min="1" max="200" class="ct-input" style="width:100%;margin-top:4px" /></label>
            <label>每集镜头数：<input v-model.number="shotsPerEp" type="number" min="4" max="120" class="ct-input" style="width:100%;margin-top:4px" /></label>
            <label>平均抽卡/重试倍率：<input v-model.number="retryMultiplier" type="number" min="1" max="10" step="0.1" class="ct-input" style="width:100%;margin-top:4px" /></label>
            <label>单张分镜图单价 (元)：<input v-model.number="imageUnitCost" type="number" min="0" step="0.05" class="ct-input" style="width:100%;margin-top:4px" /></label>
            <label>单条视频生成单价 (元)：<input v-model.number="videoUnitCost" type="number" min="0" step="0.1" class="ct-input" style="width:100%;margin-top:4px" /></label>
            <label>单集配音/配乐成本 (元)：<input v-model.number="audioPerEp" type="number" min="0" step="1" class="ct-input" style="width:100%;margin-top:4px" /></label>
            <label>会员订阅分摊 (元)：<input v-model.number="monthlySubCost" type="number" min="0" step="10" class="ct-input" style="width:100%;margin-top:4px" /></label>
            <label>人工时薪 (元，个人可填 0)：<input v-model.number="hourlyRate" type="number" min="0" step="10" class="ct-input" style="width:100%;margin-top:4px" /></label>
          </div>
          <label>预计人工剪辑与修订工时（小时）：<input v-model.number="humanHours" type="number" min="0" step="1" class="ct-input" style="width:100%;margin-top:4px" /></label>
        </div>

        <div class="obs-panel" style="display:flex;flex-direction:column;justify-content:space-between">
          <div>
            <div style="font-size:12.5px;color:#b3c0d1">估算总预算（估算值）</div>
            <div class="obs-num" style="font-size:38px;font-weight:800;color:#54c6a0;margin:6px 0">¥{{ grandTotal.toFixed(2) }}</div>
            <div style="font-size:13px;color:#cbd5e1;margin-bottom:14px">
              折合单集约 <strong class="obs-num">¥{{ perEpisode.toFixed(2) }}</strong> ｜ 有效镜头 {{ totalShots }} 个 ｜ 含重试约生成 {{ effectiveGenerations }} 次
            </div>
            <div style="display:grid;gap:6px;font-size:13px;color:#e2e8f0">
              <div style="display:flex;justify-content:space-between"><span>角色与分镜图像估算</span><span class="obs-num">¥{{ imageCost.toFixed(2) }}</span></div>
              <div style="display:flex;justify-content:space-between"><span>图生视频生成估算</span><span class="obs-num">¥{{ videoCost.toFixed(2) }}</span></div>
              <div style="display:flex;justify-content:space-between"><span>配音与音乐素材估算</span><span class="obs-num">¥{{ audioCost.toFixed(2) }}</span></div>
              <div style="display:flex;justify-content:space-between"><span>工具会员分摊</span><span class="obs-num">¥{{ monthlySubCost.toFixed(2) }}</span></div>
              <div style="display:flex;justify-content:space-between"><span>人工修订成本</span><span class="obs-num">¥{{ laborCost.toFixed(2) }}</span></div>
            </div>
          </div>
          <div class="obs-panel-2" style="margin-top:12px;font-size:12px;color:#b3c0d1">
            合规提示：免费额度不等于可商用、免水印或永久免费；请务必在发行前核对剧本、肖像、声音与平台 AI 内容标识要求。
          </div>
        </div>
      </div>
    </div>

    <!-- 40 Tools Unified Explorer -->
    <h3>AI 短剧与漫剧 40 款工具统一档案库（含 14 项跨库实体去重映射）</h3>
    <div class="ct-toolbar">
      <input v-model="query" class="ct-input" style="flex:1;min-width:200px" type="search" placeholder="搜索短剧工具（可灵、即梦、Seedance、Runway、ElevenLabs、剪映）..." aria-label="搜索短剧工具" />
      <span style="font-size:13px;color:#64748b">命中 <strong class="tabular-nums">{{ filtered.length }}</strong> / {{ SHORT_DRAMA_TOOLS.length }}</span>
    </div>
    <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:18px">
      <button v-for="c in categories" :key="c" type="button" class="ct-pill" :class="{ active: activeCat === c }" @click="activeCat = c">{{ c }}</button>
    </div>

    <div class="ct-grid-2">
      <article v-for="t in filtered" :key="t.code" class="ct-card" style="display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-bottom:8px">
            <span class="ct-badge ct-badge-primary">{{ t.code }} · {{ t.category }}</span>
            <span v-if="t.existingAiEntityId" class="ct-badge ct-badge-teal">已关联主 AI 库</span>
            <span v-else class="ct-badge ct-badge-slate">{{ t.productType }}</span>
          </div>
          <h4 style="margin:0 0 6px;font-size:16.5px;color:#0f172a">{{ t.name }}</h4>
          <p style="margin:0 0 8px;font-size:13.5px;color:#475569;line-height:1.6">{{ t.positioning }}</p>
          <div style="font-size:12px;color:#64748b;background:#f8fafc;border-radius:8px;padding:8px 10px">
            <div><strong>限制核对：</strong>{{ t.limitations }}</div>
            <div style="margin-top:4px"><strong>状态：</strong>{{ t.status }}</div>
          </div>
        </div>
        <div style="margin-top:10px;padding-top:8px;border-top:1px solid #f1f5f9;display:flex;justify-content:space-between;align-items:center">
          <a v-if="t.officialUrl" :href="t.officialUrl" target="_blank" rel="noopener noreferrer" class="ct-btn ct-btn-outline ct-btn-sm">官方或候选入口 ↗</a>
          <span style="font-size:12px;color:#64748b">整理：{{ t.updatedAt }}</span>
        </div>
      </article>
    </div>
  </div>
</template>
