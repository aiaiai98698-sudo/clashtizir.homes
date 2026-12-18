export interface NetworkEntity {
  id: string
  name: string
  category: '线路架构' | '传输协议' | '代理内核' | 'IP 属性与网络指标'
  shortDef: string
  mechanism: string
  pros: string[]
  caveats: string[]
  relatedClients: string[]
}

export const NETWORK_ENTITIES: NetworkEntity[] = [
  {
    id: 'iepl',
    name: 'IEPL 国际以太网专线',
    category: '线路架构',
    shortDef: '基于二层以太网点对点传输的国际专线架构，常见于中高端机场的跨境传输段。',
    mechanism: '流量通常先进入国内 BGP/三网入口，再经运营商跨境二层专线直达香港、新加坡或日本落地，避开公网国际出口拥塞。',
    pros: ['跨境段通常不经过公网国际拥塞出口，晚高峰丢包率与抖动更有控制空间', '香港/新加坡/日本等近邻区域往往可获得较低 RTT'],
    caveats: ['“IEPL”属于架构宣称，是否真实部署、带宽余量是否充足仍取决于运营商采购与超售控制', '不能仅凭线路标签推定长期稳定或原生解锁'],
    relatedClients: ['Clash Verge Rev', 'Shadowrocket', 'FlClash'],
  },
  {
    id: 'iplc',
    name: 'IPLC 国际专线电路',
    category: '线路架构',
    shortDef: '国际私用出租电路，点对点物理或时分复用跨境专线，成本高且带宽稀缺。',
    mechanism: '端到端私有专线通道，适合低时延、对抖动敏感的跨境传输与企业远程办公场景。',
    pros: ['点对点低延迟与稳定路由路径', '跨运营商转发路径通常较短'],
    caveats: ['商业零售场景下往往仅部分高阶套餐或特定节点组采用，需核对具体套餐权益', '实际吞吐仍受入口宽带与共享用户数限制'],
    relatedClients: ['Clash Verge Rev', 'Stash', 'Surge 5'],
  },
  {
    id: 'bgp-relay',
    name: 'BGP 多线中转',
    category: '线路架构',
    shortDef: '通过国内多线 BGP 入口聚合电信、联通、移动访问后再转发至海外落地节点。',
    mechanism: 'BGP 是自治系统间路由协议，使三网用户都能就近接入同一入口 IP，但跨境段仍可能走公网优化或专线。',
    pros: ['对三网跨运营商接入更友好，减少单线入口绕路', '成本较纯专线更可控，适合性价比套餐'],
    caveats: ['BGP 本身是路由机制而非跨境专线，具体晚高峰表现取决于入口到落地的传输链路'],
    relatedClients: ['Clash Verge Rev', 'v2rayN', 'v2rayNG'],
  },
  {
    id: 'vless',
    name: 'VLESS 协议',
    category: '传输协议',
    shortDef: '轻量化无状态代理传输协议，常搭配 TLS 或 REALITY 加密运行。',
    mechanism: '去除冗余头部加密，依赖外层 TLS/REALITY 提供传输安全与抗特征识别能力，在现代 Mihomo、Xray 与 sing-box 内核中广泛支持。',
    pros: ['协议开销低、吞吐效率高（在本次珠海联通 9Gbps 实测中多款 VLESS 节点单线程表现突出）', '在 Clash Verge Rev（Mihomo）、v2rayN、Shadowrocket 等主流客户端支持成熟'],
    caveats: ['旧版 Clash 原版内核不支持 VLESS REALITY，需确认使用 Mihomo 或 sing-box 内核客户端'],
    relatedClients: ['Clash Verge Rev', 'v2rayN', 'v2rayNG', 'FlClash', 'Hiddify'],
  },
  {
    id: 'shadowsocks',
    name: 'Shadowsocks (SS / SS-2022)',
    category: '传输协议',
    shortDef: '轻量级 SOCKS5 加密代理协议，广泛用于专线/中转机场订阅。',
    mechanism: '采用 AEAD（如 aes-256-gcm、chacha20-ietf-poly1305）或 2022 规范对称加密，客户端兼容性覆盖最广。',
    pros: ['几乎所有桌面、移动与软路由客户端原生支持', '在专线/中转场景下资源占用低，适合低功耗设备与路由器'],
    caveats: ['直连环境下更依赖传输层封装与端口策略，部分老旧设备不支持 SS-2022 加密套件'],
    relatedClients: ['Clash Verge Rev', 'Shadowrocket', 'OpenClash', 'v2rayNG'],
  },
  {
    id: 'trojan',
    name: 'Trojan 协议',
    category: '传输协议',
    shortDef: '基于标准 TLS 1.3 握手并模拟常规 HTTPS 流量特征的代理协议。',
    mechanism: '验证通过则转发代理流量，未通过则回落到常规 Web 服务，兼顾兼容性与隐蔽性。',
    pros: ['全平台客户端生态成熟，Mihomo/Shadowrocket/Stash/Surge 均稳定支持', '在常规 TLS 端口下部署与维护简洁'],
    caveats: ['握手阶段需要标准 TLS 往返，高延迟地区首包体感略受 RTT 影响'],
    relatedClients: ['Clash Verge Rev', 'Stash', 'Shadowrocket', 'Surge 5'],
  },
  {
    id: 'hysteria2',
    name: 'Hysteria 2 协议',
    category: '传输协议',
    shortDef: '基于 QUIC/UDP 与自适应拥塞控制的高吞吐代理协议。',
    mechanism: '在存在一定丢包的弱网/跨洋链路上通过 UDP 拥塞算法快速提升吞吐，显著降低高丢包网络下的卡顿。',
    pros: ['弱网、高延迟或跨洋公网环境下吞吐恢复快', 'Mihomo、sing-box、Shadowrocket、Karing 等新版本均已支持'],
    caveats: ['部分校园网、企业网或特定宽带时段存在 UDP QoS 限速，需准备 TCP 类协议作为备用'],
    relatedClients: ['Clash Verge Rev', 'Hiddify', 'Karing', 'sing-box for Android'],
  },
  {
    id: 'anytls',
    name: 'AnyTLS 协议',
    category: '传输协议',
    shortDef: '面向缓解 TLS-in-TLS 指纹特征的新一代轻量化传输协议。',
    mechanism: '通过填充与会话复用机制规避嵌套 TLS 的数据包长度特征，在 2026 年部分机场（如光速云电信专组）已出现在实测订阅中。',
    pros: ['针对特定运营商敏感链路提供额外传输选项', '较新版 Mihomo / sing-box 客户端已陆续跟进支持'],
    caveats: ['老旧客户端版本可能无法识别 AnyTLS 节点，使用前请先升级内核版本'],
    relatedClients: ['Clash Verge Rev', 'FlClash', 'Clash Mi', 'Shadowrocket'],
  },
  {
    id: 'mihomo-core',
    name: 'Mihomo 内核（原 Clash Meta）',
    category: '代理内核',
    shortDef: '原 Clash 停更后的核心开源继任内核，也是当前 Clash 生态客户端的事实标准。',
    mechanism: '兼容标准 Clash YAML 订阅与规则集，并扩展支持 VLESS、Hysteria 2、TUIC、WireGuard、TUN、Fake-IP DNS 等现代特性。',
    pros: ['Clash Verge Rev、FlClash、Clash Nyanpasu、Clash Mi、OpenClash 等主流软件均基于或支持 Mihomo', '规则分流语法丰富，社区规则库与 GEOIP/GEOSITE 生态完善'],
    caveats: ['客户端壳子与内核版本更新节奏不同，遇到新协议报错时应先检查内核版本号'],
    relatedClients: ['Clash Verge Rev', 'FlClash', 'Clash Nyanpasu', 'Clash Mi', 'OpenClash'],
  },
  {
    id: 'singbox-core',
    name: 'sing-box 通用代理内核',
    category: '代理内核',
    shortDef: '高性能、模块化、原生全平台的通用代理内核，采用 JSON 配置体系。',
    mechanism: '统一实现 Shadowsocks、VLESS、Trojan、Hysteria 2、TUIC、TUN 与现代 DNS 分流，资源占用与移动终端续航控制优秀。',
    pros: ['官方直接维护 Android/iOS/macOS/Linux 图形端，同时驱动 Hiddify、Karing、HomeProxy', '内存占用低，非常适合软路由与移动端'],
    caveats: ['配置格式为 JSON，与传统 Clash YAML 不直接互通，导入机场订阅时通常需客户端内置转换或机场提供 sing-box 订阅'],
    relatedClients: ['Hiddify', 'Karing', 'sing-box for Android', 'sing-box for iOS', 'HomeProxy'],
  },
  {
    id: 'native-ip-udp',
    name: '原生 IP / 商宽 IP 与 UDP NAT 类型',
    category: 'IP 属性与网络指标',
    shortDef: '决定流媒体/AI 地区识别、游戏联机语音及风控触发频率的关键落地属性。',
    mechanism: '落地 IP 按归属可分为机房/商宽 IP 与住宅 ISP IP；UDP NAT 类型分为 FullCone（最利于联机/语音）、RestrictedCone 与 Unknown。',
    pros: ['FullCone UDP 利于语音通话、P2P 与部分游戏联机', '低风险度 IP 往往减少 Cloudflare 验证码与平台风控'],
    caveats: ['机房/商宽 IP 也能通过合规路由解锁部分流媒体，但容易随下游策略波动；任何 IP 属性均非永久不变'],
    relatedClients: ['Clash Verge Rev', 'Shadowrocket', 'OpenClash'],
  },
]
