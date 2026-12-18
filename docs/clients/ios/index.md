---
title: iOS / iPadOS 代理客户端推荐：Shadowrocket 小火箭、Stash 与 Surge｜clash梯子软件
description: iPhone、iPad 与 Apple TV 代理软件选型指南：横评 Shadowrocket（小火箭）、Stash、Quantumult X、Surge 5、sing-box、Streisand 与 Karing，详解外区防锁机红线、50MB 内存上限与路由优化。
dateModified: "2026-12-18"
schemaType: CollectionPage
canonicalPath: /clients/ios/
faqs:
  - q: "iPhone 新手买 Shadowrocket（小火箭）还是 Stash？"
    a: "预算优先且希望全协议通吃、低价一次买断首选 Shadowrocket（小火箭）；若电脑端重度使用 Clash / Mihomo YAML 规则集并希望在 iPhone、iPad 与 Apple TV 原生复用覆写规则，Stash 的还原度最高。"
  - q: "为什么在中国大陆区 App Store 搜不到 Shadowrocket 或 Stash？"
    a: "受不同地区应用商店上架政策影响，主流通用代理客户端仅在美区、港区、日区等非大陆区 App Store 分发。需使用本人合法持有的非大陆区个人 Apple ID 登录 App Store 下载，切勿在系统设置登录陌生共享账号。"
  - q: "用别人分享的美区 Apple ID 下载小火箭有什么风险？如何绝对避免锁机？"
    a: "最大风险是激活锁勒索：一旦在系统「设置 → Apple 账户 / iCloud」登录陌生共享账号并开启查找功能，对方即可远程锁机抹除数据。绝对红线是绝不在系统设置登录任何共享账号，下载软件仅限在 App Store 右上角切换，最稳妥的是注册本人专属外区账号。"
  - q: "为什么 iPhone 开启代理后用一会儿就会自动断开（VPN 图标消失）？"
    a: "多数突发断连源于 iOS 对 NetworkExtension 隧道进程施加的 50MB 硬内存上限。加载超大 GeoIP/GeoSite 规则、叠开过多去广告或 MitM 抓包脚本、或开启高频全量并发测速时，系统 Jetsam 会强杀隧道，精简规则集并关闭冗余脚本即可显著改善。"
  - q: "Shadowrocket 的全局路由中配置（Config）、代理（Proxy）、直连与场景（Scene）有什么区别？"
    a: "配置（Config）按规则分流国内直连与海外代理，是日常首选；代理（Proxy）全流量走节点，易耗尽流量并触发国内 App 风控；直连（Direct）用于排障；场景（Scene）则按 Wi-Fi SSID 或蜂窝网络自动切换策略。"
  - q: "Stash、Quantumult X（圈X）与 Surge 5 之间该怎么选？"
    a: "无缝复用桌面端 Clash YAML 与覆写选 Stash；热衷重写脚本、去广告模块与定时任务且看重买断性价比选 Quantumult X；网络工程师追求极致稳定、Ponte 远程回家与专业抓包调试且预算充足选 Surge 5。"
  - q: "iOS 上有哪些免费或开源的代理客户端可以替代小火箭？"
    a: "可在外区 App Store 核对免费或开源的 sing-box for iOS（SFI）、Streisand、Hiddify、Karing、Clash Mi，以及偏轻量的 Potatso 与 OneClick。它们同样不含任何节点，其中 sing-box 系客户端内存占用极低。"
  - q: "从家里 Wi-Fi 走到户外切到 5G 时，iPhone 显示连着 VPN 却打不开网页怎么办？"
    a: "通常是旧接口断开后套接字残留或系统特性冲突导致。建议关闭系统「无线局域网助理」与「iCloud 专用代理」，并在客户端开启按需连接（Connect On Demand）与网络变化时重置连接选项。"
  - q: "Apple TV（tvOS）没有浏览器，怎么配合 iPhone 上的 Stash 或 Shadowrocket 配置代理？"
    a: "tvOS 17 及以上已原生支持 VPN 扩展。下载对应 tvOS 客户端后，无需遥控器手打长链接，可直接通过手机扫码推送、局域网网页控制台导入，或利用同一 Apple ID 的 iCloud 同步自动下发订阅与规则。"
---

# iOS / iPadOS 代理客户端选型指南（iPhone / iPad）

> **Answer-First 推荐**：iOS 平台以成熟的 App Store 付费客户端为主力，同时已形成完善的开源内核梯队。**全协议通用与性价比首选 Shadowrocket（小火箭）**；**Clash / Mihomo 规则党首选 Stash**；**脚本重写与抓包玩家选 Quantumult X（圈X）**；**旗舰专业网络调试选 Surge 5**；**免费开源体验可核对 sing-box for iOS、Streisand、Hiddify、Karing 与 Clash Mi**。切记严守「绝不在系统 iCloud 登录共享 Apple ID」红线，并控制规则体积以避开 50MB 隧道内存上限。

## iOS / iPadOS 客户端档案一览

下方交互检索库汇总了本站收录的 iOS / iPadOS 全量代理客户端档案，可按内核与分发方式筛选：

<ClientDirectory initial-platform="ios" />

## 11 款 iOS 代理客户端深度横评（付费买断 vs 免费开源）

iOS 代理软件的核心分化在于**收费机制、原生配置生态、重写抓包能力以及在 50MB 内存红线下的运行效率**。以下对本站收录的 11 款客户端做完整对比：

| 客户端名称 | 授权收费模式 | 内核与协议特征 | 订阅格式适配 | 规则 / 脚本 / 抓包能力 | Apple TV / iCloud | 内存占用特征 | 最适合的用户画像 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Shadowrocket（小火箭）** | 付费买断（门槛最低） | 独立全协议内核 | 原生通用订阅、Clash 转换与扫码 | 规则分流、模块、基础 MitM | iCloud 备份及 tvOS（以商店为准） | 较低，日常稳健 | 绝大多数 iPhone 新手与性价比实用派 |
| **Stash** | 付费软件（以商店为准） | 原生 Clash / Mihomo 规则引擎 | 直接原生导入标准 Clash YAML | 强覆写（Overrides）、脚本与 MitM | 深度适配 iCloud 与 tvOS | 中等，需精简超大规则集 | 桌面端重度使用 Clash 生态的跨端用户 |
| **Quantumult X（圈X）** | 付费买断 | 独立高性能内核 | 圈X专属格式或经转换导入 | 极强：重写、去广告、定时任务、抓包 | 支持 iCloud 同步 | 较低，叠开多脚本会升高 | 喜欢玩转重写与去广告的进阶玩家 |
| **Surge 5** | 付费（订阅/功能解锁） | 旗舰级网络调试引擎 | 原生 Surge 配置 | 行业天花板：深度抓包、Ponte、子网网关 | iCloud 与 Mac 协同完善 | 极佳的内存与连接调度 | 网络工程师、开发者与旗舰全家桶用户 |
| **sing-box for iOS（SFI）** | 开源免费 | 官方原生 sing-box | sing-box JSON / 远程 Profile | `.srs` 现代二进制规则集 | iCloud 同步与 tvOS | 极低，50MB 红线下极稳 | 熟悉 sing-box 配置规范的自建与极客用户 |
| **Streisand** | 免费分发（以商店为准） | 多协议集成内核 | 通用订阅、VLESS/Hysteria 2 等 | 基础国内外分流与简洁路由 | 单机本地为主 | 较低，轻量流畅 | 不想付费买小火箭、追求简洁的轻量用户 |
| **Hiddify** | 开源免费 | sing-box 内核 | 自动兼容常见多类订阅 | 一键开箱即用，弱化复杂脚本 | 多平台逻辑统一 | 较低至中等 | 手机电脑追求极简统一界面的新手 |
| **Karing** | 开源免费 | sing-box 内核 | 兼容 Clash / sing-box / 通用 | 多机场聚合与规则分组 | 跨平台配置迁移 | 中等偏低 | 多机场切换、跨端协同用户 |
| **Clash Mi** | 开源免费 | Mihomo 内核 | 原生 Clash YAML | 专注核心 Mihomo 分流 | 跨五端理念一致 | 较低 | 想在 iOS 免费原生跑 Clash 配置的用户 |
| **Potatso** | 免费/轻量分发 | 传统轻量内核 | 基础节点与常见订阅 | 基础规则分流 | 单机轻量使用 | 低 | 轻度临时连接备用 |
| **OneClick** | 免费/轻量分发 | 传统多协议内核 | 基础链接与扫码 | 极简一键连接 | 单机轻量使用 | 低 | 极轻度入门备用 |

### 四大商业主力决策逻辑

- **Shadowrocket（小火箭）**：iOS 生态的国民级通用标杆，一次性买断成本低、对新协议（VLESS、Hysteria 2、AnyTLS 等，以商店最新版为准）跟进最快，几乎所有机场均提供一键导入按钮。
- **Stash**：直接原生运行标准 Clash YAML、`rule-providers` 与覆写规则，让桌面端使用 [Clash Verge Rev](/clients/windows/) 或 [FlClash](/clients/android/) 的用户实现零割裂迁移。
- **Quantumult X（圈X）**：中文脚本与去广告重写生态极其繁荣，适合愿意维护自定义重写规则的进阶玩家；但需机场提供圈X格式或进行订阅转换。
- **Surge 5**：专业级移动端网络工程套件，涵盖深度 HTTPS 抓包、Ponte 远程回家与极致内存调度，适合预算充裕的开发者与重度苹果全家桶用户。

## App Store 区域规则、开发者核验与防锁机安全红线

下载正版客户端的第一要务是**保护设备所有权与账号安全**，避免因图省事而遭遇恶意激活锁或买到高仿山寨软件。

### 绝对红线：严禁在系统 iCloud 登录共享 Apple ID

> **高危安全警告**：**绝对不要在系统「设置 → 顶部 Apple 账户 / iCloud」中登录任何陌生共享 Apple ID、租借号或低价成品号！** 一旦共享账号开启「查找我的 iPhone」并被恶意修改密码或标记丢失，你的手机会被远程锁死变砖并面临勒索。

**唯一安全的操作路径**：
1. 优先自行注册并绑定本人邮箱与手机号的非大陆区个人 Apple ID（美区、港区或日区），通过正规渠道充值官方 Apple 礼品卡买断软件，永久归属本人名下。
2. 切换下载**仅限在蓝色图标的 App Store 商店内部**：点击右上角头像 → 滑至底部退出 → 登录外区个人账号下载正版应用 → 下载后即可切回原商店账号，系统「设置」中的 iCloud 始终保持主账号不动。

### 3 秒识破 App Store 山寨高仿应用

外区商店搜索结果和广告位常混入高仿付费山寨 App，下单前务必核对三项信息：① **精确英文原名**（如 `Shadowrocket`、`Stash`、`Quantumult X`、`Surge 5`）；② **开发者实体署名**（如 Shadowrocket 对应 `Shadow Launch Technology Limited`、Stash 对应 `Stash Networks Inc.`、Quantumult X 对应 `Cross Utility Ltd.`、Surge 对应 `Yachen Liu`，具体以各官网实时公示为准）；③ **历史版本迭代记录与评论区时间线**，切勿盲点顶部推广位。

## iOS NetworkExtension 50MB 内存红线与隧道防崩溃调优

即便你的 iPhone 配备 8GB 内存，开启代理看视频或高并发加载网页时仍可能突然发现状态栏 VPN 图标消失并闪断重连。根源在于 iOS 沙盒架构对后台数据包隧道进程（`NEPacketTunnelProvider` / NetworkExtension）设置了极其严格的**硬内存天花板（iOS 15+ 约 50MB，旧系统更低）**。一旦规则展开与连接缓冲区瞬间冲破 50MB，系统内核 Jetsam 会立刻强杀隧道。

### 将隧道常驻内存稳压在 15–30MB 的 5 项实战调优

1. **拒绝把桌面端巨型规则集照搬进手机**：切勿在 iOS 上加载包含 10 万条以上纯文本正则的去广告库或完整版 `GeoSite.dat`。优先选用精简分流规则，sing-box 系客户端务必采用编译后的二进制 `.srs` 规则集。
2. **按需关闭非必要 MitM 解密**：HTTPS 中间人解密叠加上百条重写脚本会在高并发图片/网页加载时大幅推高内存峰值，无刚需时建议关闭 MitM 或仅保留极少数核心域名。
3. **精简冗余节点与并发测速**：机场订阅若含上百个节点，高并发自动测速会同时拉起大量 TLS 握手缓冲区；建议过滤无用节点并关闭后台高频全量自动测速。
4. **确保大流量国内任务直连**：国内网盘、应用商店更新、系统升级包多线程下载极易撑爆隧道缓冲，务必确认规则正确命中 `DIRECT`。
5. **借助内置仪表盘监测**：Stash 仪表盘与 Surge 活动监控均提供实时隧道内存读数，打开 4K 视频并发浏览网页测试 5 分钟，常驻内存稳定在 **15MB–30MB** 即属高稳态。

## Shadowrocket 路由模式详解（Config / Proxy / Direct / Scene）

Shadowrocket 首页的 **全局路由（Global Routing）** 决定了全机流量的走向，配错会导致流量暴涨或国内 App 异常：

| 全局路由模式 | 数据包转发逻辑 | 流量与速度表现 | 适用场景 |
| --- | --- | --- | --- |
| **配置（Config）** | 按 `.conf` 规则分流（国内直连、海外代理、广告拦截） | 最省流量、国内零绕路、海外顺畅 | **日常 95% 场景的唯一推荐默认模式** |
| **代理（Proxy）** | 全机流量（含微信、银行、抖音）强制走代理节点 | 极耗机场流量、国内变慢且易触发风控 | 仅用于临时排障测试 |
| **直连（Direct）** | 保持隧道挂载但全走本地直连 | 不消耗机场流量 | 排查本地网络与节点故障 |
| **场景（Scene）** | 按 Wi-Fi SSID 或蜂窝状态自动切换路由策略 | 高度自动化，免手工开关 | 家里软路由 Wi-Fi 自动直连，出门 5G 自动走配置 |

**4 项高阶实用配置**：① 在底部「配置」页导入口碑良好的精简分流配置并选中 **配置** 路由；② 在「设置 → 按需连接」开启开关，实现锁屏唤醒或重载后系统自动拉起；③ 家中已部署 [OpenWrt 软路由透明代理](/clients/openwrt/) 时，将家庭 Wi-Fi 名称加入「按需连接 → 无线局域网断开列表」，实现回家自动关小火箭、出门切 5G 自动开启，杜绝双重代理延迟翻倍；④ 订阅开启「打开时更新」并手动固定 2–3 个低延迟晚高峰主力节点。

## Stash 原生 Clash 兼容架构、iCloud 同步与 Apple TV（tvOS）部署

对电脑端已用熟 Clash 生态的用户，**Stash** 提供了最顺畅的苹果全家桶闭环：

1. **原生 YAML 与覆写机制**：机场标准 Clash 订阅链接可直接粘贴进 Stash，无需经手陌生第三方在线转换站。同时，Stash 原生支持 **覆写**（Overrides）机制：你可以在不改动远程订阅的前提下，把 AI 专属节点规则（如固定 ChatGPT / Claude 走日美节点）、家庭 NAS 内网直连段写成独立覆写模块，每次机场更新节点后个人规则依然自动生效。
2. **iCloud 跨端同步避坑**：Stash、Surge、Quantumult X 与 sing-box for iOS 均支持 iCloud Drive 同步配置。开启多端同步前务必先做一份本地备份，且避免两台离线设备同时修改同一配置引发旧文件覆盖新文件。
3. **Apple TV（tvOS）客厅大屏配对 SOP**：tvOS 17 起苹果原生开放 VPN 扩展，Apple TV 可直接运行 Stash、Shadowrocket 或 sing-box 的 tvOS 客户端（授权细则以商店实时页面为准），免去用遥控器输入长链接的痛苦——只需① 开启同一 Apple ID 的 iCloud 自动同步，或② 打开 Apple TV 端局域网控制面板，用同 Wi-Fi 下的 iPhone 扫码在手机浏览器内粘贴订阅与切换节点即可。若客厅还有 PS5 / Switch 等无法装 App 的主机，再结合 [OpenWrt 软路由](/clients/openwrt/) 统筹全屋透明分流。

## iOS Wi-Fi / 5G 切换断流与蜂窝网络稳定性优化

走出家门从 Wi-Fi 切到 5G 时，iPhone 常出现「状态栏 VPN 图标还在但所有网页转圈」的假死状态，源于旧网卡 TCP 套接字未及时回收或系统特性冲突。按以下 4 步即可大幅根治：

1. **关闭「iCloud 专用代理（Private Relay）」**：进入系统「设置 → Apple 账户 → iCloud → 专用代理」将其关闭，避免苹果自带双跳中继与第三方 VPN 隧道叠加造成握手超时和流媒体地区误判。
2. **关闭「无线局域网助理（Wi-Fi Assist）」**：进入「设置 → 蜂窝网络」拉至底部关闭该项，防止弱 Wi-Fi 边缘系统反复在 Wi-Fi 与 5G 间横跳打断代理长连接。
3. **开启「网络变化时重置连接」**：在客户端底层设置中确保网络接口切换自动重置旧连接池，并配合「按需连接」加快隧道重建。
4. **优选抗切网抖动的线路与协议**：蜂窝移动基站频繁切换时，采用优质 IEPL / BGP 入口搭配 VLESS、AnyTLS 或 Shadowsocks 协议的节点通常重连更快、晚高峰丢包更少。

## iOS 订阅兼容性核对与机场搭配建议

在苹果生态下选机场，**切勿迷信「提供自研 iOS App」的宣传**——未上架正式商店的企业签名 App 极易掉签闪退，TestFlight 测试版不仅名额稀缺且每 90 天过期。长期最稳的方案永远是：**外区 App Store 正版通用客户端 + 开放标准第三方订阅的稳定机场**。

本站资料库中，[光速云](/brands/guangsuyun/) 明确支持 Clash 与 Shadowrocket 第三方订阅，覆盖 IEPL 专线及 VLESS / AnyTLS / Shadowsocks 协议，且多档套餐标注不限设备，便于同时覆盖 iPhone、iPad、Mac 与 Apple TV；选购前亦可配合 [全平台客户端总览](/clients/)、[多品牌横向对比工作台](/tools/compare/) 与 [客户端故障排障指南](/guides/troubleshooting/) 核对计费周期与流量规则。

<AffiliateCta
  brand-name="光速云"
  affiliate-url="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y"
  promo-code="AMM"
  headline="原生支持 Shadowrocket 小火箭与 Stash / Clash 订阅：光速云"
  note="资料覆盖 IEPL 专线与 VLESS / AnyTLS / Shadowsocks 协议，提供标准 Clash 与 Shadowrocket 第三方订阅，年付轻量版 99 元/年、月付入门 25 元/168GB；实际在售规则以官网为准。"
  detail-url="/brands/guangsuyun/"
  :compact="true"
/>

## 常见问题解答

### iPhone 新手买 Shadowrocket（小火箭）还是 Stash？

预算优先且希望全协议通吃、低价一次买断首选 Shadowrocket（小火箭）；若电脑端重度使用 Clash / Mihomo YAML 规则集并希望在 iPhone、iPad 与 Apple TV 原生复用覆写规则，Stash 的还原度最高。

### 为什么在中国大陆区 App Store 搜不到 Shadowrocket 或 Stash？

受不同地区应用商店上架政策影响，主流通用代理客户端仅在美区、港区、日区等非大陆区 App Store 分发。需使用本人合法持有的非大陆区个人 Apple ID 登录 App Store 下载，切勿在系统设置登录陌生共享账号。

### 用别人分享的美区 Apple ID 下载小火箭有什么风险？如何绝对避免锁机？

最大风险是激活锁勒索：一旦在系统「设置 → Apple 账户 / iCloud」登录陌生共享账号并开启查找功能，对方即可远程锁机抹除数据。绝对红线是绝不在系统设置登录任何共享账号，下载软件仅限在 App Store 右上角切换，最稳妥的是注册本人专属外区账号。

### 为什么 iPhone 开启代理后用一会儿就会自动断开（VPN 图标消失）？

多数突发断连源于 iOS 对 NetworkExtension 隧道进程施加的 50MB 硬内存上限。加载超大 GeoIP/GeoSite 规则、叠开过多去广告或 MitM 抓包脚本、或开启高频全量并发测速时，系统 Jetsam 会强杀隧道，精简规则集并关闭冗余脚本即可显著改善。

### Shadowrocket 的全局路由中配置（Config）、代理（Proxy）、直连与场景（Scene）有什么区别？

配置（Config）按规则分流国内直连与海外代理，是日常首选；代理（Proxy）全流量走节点，易耗尽流量并触发国内 App 风控；直连（Direct）用于排障；场景（Scene）则按 Wi-Fi SSID 或蜂窝网络自动切换策略。

### Stash、Quantumult X（圈X）与 Surge 5 之间该怎么选？

无缝复用桌面端 Clash YAML 与覆写选 Stash；热衷重写脚本、去广告模块与定时任务且看重买断性价比选 Quantumult X；网络工程师追求极致稳定、Ponte 远程回家与专业抓包调试且预算充足选 Surge 5。

### iOS 上有哪些免费或开源的代理客户端可以替代小火箭？

可在外区 App Store 核对免费或开源的 sing-box for iOS（SFI）、Streisand、Hiddify、Karing、Clash Mi，以及偏轻量的 Potatso 与 OneClick。它们同样不含任何节点，其中 sing-box 系客户端内存占用极低。

### 从家里 Wi-Fi 走到户外切到 5G 时，iPhone 显示连着 VPN 却打不开网页怎么办？

通常是旧接口断开后套接字残留或系统特性冲突导致。建议关闭系统「无线局域网助理」与「iCloud 专用代理」，并在客户端开启按需连接（Connect On Demand）与网络变化时重置连接选项。

### Apple TV（tvOS）没有浏览器，怎么配合 iPhone 上的 Stash 或 Shadowrocket 配置代理？

tvOS 17 及以上已原生支持 VPN 扩展。下载对应 tvOS 客户端后，无需遥控器手打长链接，可直接通过手机扫码推送、局域网网页控制台导入，或利用同一 Apple ID 的 iCloud 同步自动下发订阅与规则。
