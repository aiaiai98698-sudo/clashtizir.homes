<script setup lang="ts">
import { ref } from 'vue'
import { SITE_CONFIG, SITE_STATS } from '../../data/site'
import { BRANDS } from '../../data/brands-store'

const primary = BRANDS[0]
const featuredTop = BRANDS.slice(0, 6)
const copied = ref(false)

function copyPromo() {
  if (!primary.promoCode || typeof navigator === 'undefined') return
  navigator.clipboard?.writeText(primary.promoCode)
  copied.value = true
  setTimeout(() => { copied.value = false }, 2000)
}
</script>

<template>
  <div class="ct-home-wrap">
    <!-- Hero Band -->
    <section style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,310px),1fr));gap:26px;align-items:stretch;margin-bottom:36px">
      <div style="display:flex;flex-direction:column;justify-content:center">
        <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px">
          <span class="ct-badge ct-badge-primary">Clash 客户端选型驱动</span>
          <span class="ct-badge ct-badge-teal">24 份实测与解锁截图归档</span>
          <span class="ct-badge ct-badge-slate">更新于 {{ SITE_CONFIG.updatedAt }}</span>
        </div>
        <h1 style="font-size:clamp(1.9rem,3.4vw,2.75rem);line-height:1.18;font-weight:800;letter-spacing:-0.03em;margin:0 0 14px;color:#0f172a">
          {{ SITE_CONFIG.brandName }}：Clash 代理客户端与实测机场决策平台
        </h1>
        <p style="font-size:16px;line-height:1.75;color:#475569;margin:0 0 22px">
          面向追求透明数据与稳定配置的中文用户。先选对 <strong>Clash Verge Rev / Mihomo / sing-box / Shadowrocket</strong> 客户端，再用统一口径核对 <strong>34 家机场品牌、224 档套餐价格与 18 家实测测速截图</strong>，避开虚标宣传与年付盲选陷阱。
        </p>
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-bottom:22px">
          <a href="/brands/guangsuyun/" class="ct-btn ct-btn-primary">阅读光速云万字实测评测 →</a>
          <a href="/tools/plan-matcher/" class="ct-btn ct-btn-outline">按预算匹配套餐</a>
          <a href="/clients/" class="ct-btn ct-btn-outline">Clash 客户端选型库</a>
          <a href="/benchmarks/" class="ct-btn ct-btn-outline">查看 24 份实测原图</a>
        </div>
        <div class="ct-grid-4">
          <div class="ct-card" style="padding:12px 14px">
            <div class="ct-metric-val" style="font-size:24px;font-weight:800;color:#1d4ed8">{{ SITE_STATS.brands }}</div>
            <div style="font-size:12.5px;color:#64748b">独立品牌档案</div>
          </div>
          <div class="ct-card" style="padding:12px 14px">
            <div class="ct-metric-val" style="font-size:24px;font-weight:800;color:#0f766e">{{ SITE_STATS.plans }}</div>
            <div style="font-size:12.5px;color:#64748b">结构化套餐价格</div>
          </div>
          <div class="ct-card" style="padding:12px 14px">
            <div class="ct-metric-val" style="font-size:24px;font-weight:800;color:#0f172a">{{ SITE_STATS.evidenceAssets }}</div>
            <div style="font-size:12.5px;color:#64748b">原始测速与解锁图</div>
          </div>
          <div class="ct-card" style="padding:12px 14px">
            <div class="ct-metric-val" style="font-size:24px;font-weight:800;color:#b45309">{{ SITE_STATS.clients }}</div>
            <div style="font-size:12.5px;color:#64748b">六大平台客户端</div>
          </div>
        </div>
      </div>

      <!-- Primary Featured Card: Guangsuyun -->
      <div class="obs-card" style="margin:0;display:flex;flex-direction:column;justify-content:space-between">
        <div>
          <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:8px;margin-bottom:12px">
            <span class="obs-tag obs-tag-ok">本站第一主推 · 6 份实测证据</span>
            <span class="obs-tag">2020 年运营资料</span>
          </div>
          <h2 style="margin:0 0 8px!important;padding:0!important;border:none!important;color:#f8fafc!important;font-size:1.5rem">
            {{ primary.name }}（IEPL / IPLC 专线 · Clash &amp; VLESS）
          </h2>
          <p style="font-size:13.5px;line-height:1.7;color:#cbd5e1;margin:0 0 14px">
            已收录 7 档覆盖月付、年付及一次性不过期的完整套餐；支持自研客户端及 Clash / Shadowrocket 第三方订阅。归档 2026-08-19 电信/移动/联通三网测速、9Gbps 单线程测速与 70 节点流媒体/OpenAI 解锁原图。
          </p>
          <div class="obs-panel" style="margin-bottom:14px">
            <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,115px),1fr));gap:10px;text-align:left">
              <div>
                <div style="font-size:11.5px;color:#94a3b8">轻量年付</div>
                <div class="obs-num" style="font-size:17px;font-weight:800;color:#38bdf8">¥99/年</div>
                <div style="font-size:11.5px;color:#cbd5e1">69GB/月 · 折¥8.25/月</div>
              </div>
              <div>
                <div style="font-size:11.5px;color:#94a3b8">极速月付</div>
                <div class="obs-num" style="font-size:17px;font-weight:800;color:#54c6a0">¥25/月</div>
                <div style="font-size:11.5px;color:#cbd5e1">168GB/月 · IPLC全1倍</div>
              </div>
              <div>
                <div style="font-size:11.5px;color:#94a3b8">一次性永久包</div>
                <div class="obs-num" style="font-size:17px;font-weight:800;color:#e7b96b">¥147</div>
                <div style="font-size:11.5px;color:#cbd5e1">247GB 总额不限时</div>
              </div>
            </div>
          </div>
        </div>

        <div>
          <div style="display:flex;flex-wrap:wrap;gap:8px;margin-bottom:12px">
            <a
              v-if="primary.affiliateUrl"
              :href="primary.affiliateUrl"
              target="_blank"
              rel="nofollow sponsored noopener"
              class="ct-btn ct-btn-primary"
              style="flex:1;min-width:150px"
            >前往光速云注册 →</a>
            <button
              type="button"
              class="ct-btn"
              style="background:#1e2b40;color:#f1f5f9;border-color:#334155"
              @click="copyPromo"
            >优惠码 {{ primary.promoCode }} · {{ copied ? '已复制' : '复制' }}</button>
            <a
              href="/brands/guangsuyun/"
              class="ct-btn"
              style="background:transparent;color:#cbd5e1!important;border-color:#475569"
            >看 6 份实测图</a>
          </div>
          <div style="font-size:11.5px;color:#94a3b8;line-height:1.55">
            含推广链接，通过链接注册可能为本站带来佣金。商业主推排序不等于独立实测第一；购买前请核对实时在售套餐与条款。
          </div>
        </div>
      </div>
    </section>

    <!-- 3-System Architecture Strip -->
    <section style="margin-bottom:40px">
      <div class="ct-grid-3">
        <a href="/clients/" class="ct-card" style="text-decoration:none;color:inherit">
          <span class="ct-badge ct-badge-primary" style="margin-bottom:8px">体系一 · 软件与技术流量</span>
          <h3 style="margin:0 0 6px;font-size:17px;color:#0f172a">Clash 客户端与订阅配置百科</h3>
          <p style="margin:0;font-size:13.5px;color:#475569;line-height:1.65">
            覆盖 Windows、macOS、Android、iOS、Linux、OpenWrt 六大平台 28 款代理软件，详解 Mihomo 与 sing-box 内核差异、TUN 模式与故障排查。
          </p>
        </a>
        <a href="/brands/" class="ct-card" style="text-decoration:none;color:inherit">
          <span class="ct-badge ct-badge-teal" style="margin-bottom:8px">体系二 · 数据库与实测证据</span>
          <h3 style="margin:0 0 6px;font-size:17px;color:#0f172a">34 家品牌档案与 24 份实测原图</h3>
          <p style="margin:0;font-size:13.5px;color:#475569;line-height:1.65">
            严守数据真实性原则：区分实测截图、品牌资料与待核实字段，完整保留异常节点与测试时间戳，绝不以宣传代替实测。
          </p>
        </a>
        <a href="/tools/" class="ct-card" style="text-decoration:none;color:inherit">
          <span class="ct-badge ct-badge-amber" style="margin-bottom:8px">体系三 · 消费决策工作台</span>
          <h3 style="margin:0 0 6px;font-size:17px;color:#0f172a">预算匹配、品牌对比与流量计算</h3>
          <p style="margin:0;font-size:13.5px;color:#475569;line-height:1.65">
            统一核算月付实付价、年付折合月价与名义每 GB 单价，支持多品牌并排对照与不限时流量可用月数估算。
          </p>
        </a>
      </div>
    </section>

    <!-- Top 6 Commercial Recommendations Snapshot -->
    <section style="margin-bottom:40px">
      <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:flex-end;gap:12px;margin-bottom:16px">
        <div>
          <h2 style="margin:0 0 4px!important;padding:0!important;border:none!important;font-size:1.45rem;color:#0f172a">
            重点商业推荐与品牌速览（按指定商业展示序）
          </h2>
          <p style="margin:0;font-size:13.5px;color:#64748b">
            下方按商业展示序呈现前 6 家重点品牌；如需按实付价格、专线或实测证据自由筛选全部 34 家，请前往<a href="/brands/">完整品牌数据库</a>。
          </p>
        </div>
        <a href="/rankings/" class="ct-btn ct-btn-outline ct-btn-sm">查看全部 15 家重点推荐 →</a>
      </div>

      <div class="ct-grid-3">
        <div
          v-for="b in featuredTop"
          :key="b.id"
          class="ct-card"
          :class="{ 'ct-card-featured': b.rank === 1 }"
          style="display:flex;flex-direction:column;justify-content:space-between"
        >
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:10px">
              <span class="ct-badge" :class="b.rank === 1 ? 'ct-badge-primary' : 'ct-badge-slate'">
                #{{ String(b.rank).padStart(2, '0') }} · {{ b.tierLabel }}
              </span>
              <span v-if="b.hasMeasuredEvidence" class="ct-badge ct-badge-teal">
                含 {{ b.evidenceIds.length }} 份实测图
              </span>
              <span v-else class="ct-badge ct-badge-amber">尚未实测</span>
            </div>
            <h3 style="margin:0 0 6px;font-size:18px;color:#0f172a">
              <a :href="b.url" style="text-decoration:none;color:inherit">{{ b.name }}</a>
            </h3>
            <p style="margin:0 0 12px;font-size:13px;color:#475569;line-height:1.6">
              {{ b.infoGain || b.summary.slice(0, 72) }}
            </p>
            <div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:12px">
              <span v-for="lt in b.lineTypes.slice(0, 2)" :key="lt" class="ct-badge ct-badge-slate">{{ lt }}</span>
              <span v-for="pr in b.protocols.slice(0, 2)" :key="pr" class="ct-badge ct-badge-slate">{{ pr }}</span>
              <span v-if="b.promoCode" class="ct-badge ct-badge-primary">优惠码 {{ b.promoCode }}</span>
            </div>
          </div>

          <div>
            <div style="display:flex;justify-content:space-between;font-size:13px;padding:10px 0;border-top:1px solid #f1f5f9;margin-bottom:10px">
              <span style="color:#64748b">最低月付/折算</span>
              <strong class="tabular-nums" style="color:#0f172a">
                <template v-if="b.minMonthlyActual">月付 ¥{{ b.minMonthlyActual }} 起</template>
                <template v-else-if="b.minMonthlyEq">年付折合 ¥{{ b.minMonthlyEq }}/月起</template>
                <template v-else>见详情页</template>
              </strong>
            </div>
            <div style="display:flex;gap:8px">
              <a :href="b.url" class="ct-btn ct-btn-outline ct-btn-sm" style="flex:1">深度档案</a>
              <a
                v-if="b.affiliateUrl"
                :href="b.affiliateUrl"
                target="_blank"
                rel="nofollow sponsored noopener"
                class="ct-btn ct-btn-primary ct-btn-sm"
                style="flex:1"
              >注册入口 ↗</a>
            </div>
          </div>
        </div>
      </div>

      <div class="ct-disclosure">
        {{ SITE_CONFIG.affiliateDisclosure }} 交流与勘误联系 Telegram：<a :href="SITE_CONFIG.telegramUrl" target="_blank" rel="noopener noreferrer">{{ SITE_CONFIG.telegramHandle }}</a>。
      </div>
    </section>

    <!-- Decision Workbench Quick Entry -->
    <section style="margin-bottom:24px">
      <div class="ct-card" style="background:#f8fafc">
        <div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:14px">
          <div>
            <h2 style="margin:0 0 6px!important;padding:0!important;border:none!important;font-size:1.25rem;color:#0f172a">
              不确定哪家机场或客户端最适合你的预算与网络？
            </h2>
            <p style="margin:0;font-size:13.5px;color:#475569">
              直接使用本站免登录静态交互工具：筛选 224 档套餐、横向对比任意 4 家品牌、计算不限时流量包可用月数，或检索 45 款 AI 工具与 40 款 AI 短剧工具。
            </p>
          </div>
          <div style="display:flex;flex-wrap:wrap;gap:8px">
            <a href="/tools/plan-matcher/" class="ct-btn ct-btn-primary ct-btn-sm">套餐匹配器</a>
            <a href="/tools/compare/" class="ct-btn ct-btn-outline ct-btn-sm">品牌横向对比</a>
            <a href="/tools/traffic-calculator/" class="ct-btn ct-btn-outline ct-btn-sm">流量计算器</a>
            <a href="/ai/short-drama/" class="ct-btn ct-btn-outline ct-btn-sm">AI短剧与成本工具</a>
            <a href="/search/" class="ct-btn ct-btn-outline ct-btn-sm">全站 Pagefind 搜索</a>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>
