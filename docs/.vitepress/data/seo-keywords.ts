export interface KeywordCluster {
  pillar: string
  targetUrl: string
  intent: '商业决策' | '品牌检索' | '软件导航' | '教程操作' | '技术知识' | '风险情报' | '扩展知识'
  primaryKeywords: string[]
  longTailExamples: string[]
  conversionPath: string
}

export const SEO_KEYWORD_CLUSTERS: KeywordCluster[] = [
  {
    pillar: '首页｜Clash 客户端选型与实测机场决策平台',
    targetUrl: '/',
    intent: '商业决策',
    primaryKeywords: ['clash梯子软件', '机场推荐', '梯子推荐', '靠谱机场', '科学上网'],
    longTailExamples: ['2026 clash 兼容机场推荐', '支持 Clash Verge 的稳定机场', '实测机场排行榜'],
    conversionPath: '首页首推光速云卡片 → /brands/guangsuyun/ 深评 → 核对套餐后跳转注册',
  },
  {
    pillar: '机场综合推荐排行与导航',
    targetUrl: '/rankings/',
    intent: '商业决策',
    primaryKeywords: ['机场排行', '机场排名', '机场排行榜', '稳定机场', '好用的机场', '性价比机场', '机场导航'],
    longTailExamples: ['2026 老牌机场推荐', '多设备不限速机场排名', '适合日常办公的机场'],
    conversionPath: '榜单筛选（价格/专线/实测）→ 品牌详情页或对比工具 → 商业推荐入口',
  },
  {
    pillar: '便宜与年付低价机场专题',
    targetUrl: '/rankings/budget/',
    intent: '商业决策',
    primaryKeywords: ['便宜机场', '低价机场', '年付机场', '学生机场', '低预算机场', '一元机场', '备用机场'],
    longTailExamples: ['100元以内年付机场推荐', '月付20元以内机场对比', '年付折合月价避坑指南'],
    conversionPath: '区分年付折算与真实月付 → 套餐价格库筛选 → 光速云99元年付等高透明档位',
  },
  {
    pillar: 'IEPL/IPLC 专线与高阶节点专题',
    targetUrl: '/rankings/iepl/',
    intent: '商业决策',
    primaryKeywords: ['IEPL 机场', 'IPLC 机场', '专线机场', '高速机场', '低延迟机场', 'BGP 机场'],
    longTailExamples: ['IEPL 和 IPLC 专线机场区别', '晚高峰低延迟香港节点机场', 'VLESS 专线机场推荐'],
    conversionPath: '技术口径核对 → 结合实测截图验证 → 专线品牌深评页转化',
  },
  {
    pillar: '不限时与大流量套餐专题',
    targetUrl: '/rankings/unlimited-traffic/',
    intent: '商业决策',
    primaryKeywords: ['不限时机场', '永久流量套餐', '大流量机场', '月付机场', '季付机场'],
    longTailExamples: ['一次性不过期流量包怎么选', '500GB 以上重度视频机场', '不限时套餐可用月数估算'],
    conversionPath: '使用流量计算器核算每 GB 成本 → 匹配光速云 147 元 247GB 等明确档位',
  },
  {
    pillar: '机场品牌大全与34家独立档案',
    targetUrl: '/brands/',
    intent: '品牌检索',
    primaryKeywords: ['机场大全', '机场评测', '机场品牌数据库', '光速云评测', '光速云官网', '光速云优惠码'],
    longTailExamples: ['光速云 99 元轻量版值得买吗', '飞猫云与光速云哪个好', '无忧链接流媒体解锁实测'],
    conversionPath: '品牌目录检索 → 独立品牌深评（含优惠码与风险核查）→ 标注披露的推广注册入口',
  },
  {
    pillar: '套餐价格数据库与消费决策工具',
    targetUrl: '/prices/',
    intent: '商业决策',
    primaryKeywords: ['机场价格', '机场价格对比', '机场套餐推荐', '机场性价比排行', '机场优惠码'],
    longTailExamples: ['按预算筛选机场套餐', '机场每GB单价排行', '月付和年付机场哪个划算'],
    conversionPath: '交互式预算选择器 / 品牌对比工具 / 流量计算器 → 直接定位适配套餐与详情页',
  },
  {
    pillar: '2026 节点测速与流媒体解锁证据库',
    targetUrl: '/benchmarks/',
    intent: '品牌检索',
    primaryKeywords: ['机场测速', '晚高峰测速', '下载速度', '网络延迟', 'Netflix 机场', 'ChatGPT 机场'],
    longTailExamples: ['三网运营商机场测速对比', '光速云 VLESS 单线程测速报告', '无忧链接御三家解锁实测'],
    conversionPath: '查看原始截图与测试口径 → 进入对应品牌评测核对套餐 → 转化',
  },
  {
    pillar: 'Clash 与全平台代理客户端知识库',
    targetUrl: '/clients/',
    intent: '软件导航',
    primaryKeywords: ['Clash', 'Clash Verge Rev', 'Mihomo', 'FlClash', 'v2rayN', 'v2rayNG', 'Shadowrocket', 'Stash', 'sing-box', 'OpenClash'],
    longTailExamples: ['Windows 代理客户端推荐', 'iOS 小火箭替代软件', 'macOS Apple Silicon Clash 客户端', 'OpenWrt 软路由插件对比'],
    conversionPath: '客户端选型与下载渠道核对 → 兼容该客户端的机场筛选（如光速云 Clash/VLESS 订阅）',
  },
  {
    pillar: '订阅教程、TUN/DNS 与故障排查',
    targetUrl: '/guides/',
    intent: '教程操作',
    primaryKeywords: ['机场使用教程', 'Clash Verge 教程', '订阅导入', 'TUN 模式', '分流规则', '节点超时', '订阅失败'],
    longTailExamples: ['Clash Verge Rev 订阅更新失败怎么办', 'TUN 模式开启后无法上网排查', 'VPN 与机场区别'],
    conversionPath: '解决配置与连接问题 → 引导核对支持标准订阅的稳定品牌档案',
  },
  {
    pillar: '线路架构与协议技术百科',
    targetUrl: '/network/',
    intent: '技术知识',
    primaryKeywords: ['VLESS', 'Trojan', 'Shadowsocks', 'Hysteria 2', '原生 IP', '流量倍率', 'UDP FullCone'],
    longTailExamples: ['VLESS 和 Shadowsocks 哪个快', 'AnyTLS 协议需要什么客户端', '机场 1 倍流量与倍率区别'],
    conversionPath: '理解底层技术术语 → 结合测速证据与客户端支持选择合适套餐',
  },
  {
    pillar: '风险预警、跑路避坑与替代情报',
    targetUrl: '/risk/',
    intent: '风险情报',
    primaryKeywords: ['机场跑路', '机场跑路预警', '机场避坑', '免费机场风险', '机场退款', '机场平替'],
    longTailExamples: ['买年付机场如何防跑路', '免费梯子和付费机场安全区别', '虚假测速图如何识别'],
    conversionPath: '掌握避坑核查清单 → 优先从月付或运营时间较长、证据透明的品牌试用',
  },
  {
    pillar: 'AI 工具、AI 短剧与免费资源扩展库',
    targetUrl: '/ai/',
    intent: '扩展知识',
    primaryKeywords: ['ChatGPT 机场', 'Claude 机场', 'Gemini 机场', 'AI 工具大全', 'AI 短剧制作工具', '免费网络检测工具'],
    longTailExamples: ['ChatGPT 与 Claude 地区使用条件', 'AI 短剧 9 步制作工作流与成本计算', 'Cloudflare Speed Test 测速口径'],
    conversionPath: 'AI 工具与场景知识获取 → 自然关联 AI 办公网络需求与解锁实测档案',
  },
]
