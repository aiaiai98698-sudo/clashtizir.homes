---
title: Clash Verge Rev 完整配置教程：订阅导入、分流规则、TUN 与 DNS｜clash梯子软件
description: 旗舰级 Clash Verge Rev（Mihomo 内核）实战手册：涵盖三平台安装与内核切换、订阅定时刷新、开箱即用 Merge YAML 与 Script 覆写模板、Fake-IP 与 Redir-Host DNS 配置、Service Mode 与 TUN 虚拟网卡及 7897 终端代理。
dateModified: "2026-12-18"
schemaType: TechArticle
canonicalPath: /guides/clash-verge-tutorial/
faqs:
  - q: Clash Verge Rev 导入订阅后应该选规则（Rule）还是全局（Global）？
    a: 绝大多数日常场景应保持规则模式（Rule），让国内网站直连、海外服务走代理、广告遥测拦截；仅在临时排查某域名是否漏走直连或验证单节点出口归属时短暂切换全局模式，测完立刻切回规则模式以免消耗多余流量并拖慢国内访问。
  - q: 为什么在 Clash Verge Rev 里直接修改订阅 YAML 后，过一天自定义规则就消失了？
    a: 因为原始订阅文件会在自动更新或手动刷新时被机场远程下发的新 YAML 整份覆盖。正确做法是保持原始订阅只读，把所有自定义分流规则、策略组和 DNS 参数写入全局扩展配置（Merge）或全局扩展脚本（Script），即可实现节点随机场同步而规则永久保留。
  - q: 为什么开启 Clash Verge Rev 后浏览器能上网，但终端命令行 git、npm 或 ChatGPT 桌面端不走代理？
    a: 许多命令行工具、Python 脚本和部分桌面应用默认不读取操作系统的 HTTP 系统代理设置。解决方法有两种：一是在 Clash Verge Rev 中安装 Service Mode 并开启 TUN 虚拟网卡接管系统全部 TCP/UDP 流量；二是在终端中手动导出指向 127.0.0.1:7897 的 HTTP_PROXY 与 HTTPS_PROXY 环境变量。
  - q: Clash Verge Rev 的 Mihomo 稳定版内核和 Alpha 内核应该怎么选？
    a: 日常生产使用优先选择 Mihomo 稳定版，崩溃率最低且内存控制成熟；只有当你的机场订阅刚上线最新协议（例如新版 AnyTLS、最新 VLESS 扩展或特定加密套件）且稳定版报错无法解析时，才临时切换至 Mihomo Alpha 版本。
  - q: Fake-IP 和 Redir-Host 两种 DNS 模式有什么区别，普通用户选哪个？
    a: Fake-IP 会在本机立即返回一个 198.18.0.0/16 保留段虚拟 IP，几乎零解析延迟且彻底规避本地 DNS 污染，是绝大多数日常与 TUN 用户的首选；仅当某些依赖真实 IP 的局域网工具、内网 VPN 或老旧游戏反作弊受影响时，再把对应域名加入 fake-ip-filter 白名单或切回 Redir-Host。
  - q: Windows 开启 TUN 模式后彻底打不开网页怎么办？
    a: 最常见原因是尚未安装 Service Mode（服务模式）导致内核无权限接管虚拟网卡，或者本机同时开启了公司 VPN、网游加速器或杀毒软件虚拟网卡产生路由表冲突。请先关闭其他所有 VPN 与加速器，在设置页安装并启动 Service Mode，再重新打开 TUN 开关。
  - q: 为什么使用光速云等机场时香港节点延迟最低，却打不开 Gemini 或 ChatGPT 网页版？
    a: OpenAI 与 Google Gemini 对香港地区存在平台侧地理限制。根据本站 2026-08-19 实测样本，光速云香港专线延迟虽低至 20–31ms，但当次实测 Gemini 失败且 OpenAI 仅限 APP；只需通过自定义分流把 Gemini 指向新加坡组、把 OpenAI 指向新加坡或美日组，日常浏览继续走香港专线即可兼得速度与可用性。
  - q: Clash Verge Rev 默认代理端口是多少，HTTP 和 SOCKS5 需要分别记两个端口吗？
    a: Clash Verge Rev 默认使用 7897 作为混合端口（mixed-port），同一个端口同时支持 HTTP、HTTPS 与 SOCKS5 协议，因此在浏览器扩展、git、curl、pip 或 Docker 中统一填写 127.0.0.1:7897 即可，无需分别记忆多个端口。
  - q: 订阅链接泄露了怎么办？
    a: 订阅链接相当于你的明文流量凭证，切勿发到公开群聊或粘贴进陌生在线转换网站；若怀疑泄露，应立即登录机场后台点击重置订阅链接使旧凭证失效，随后在 Clash Verge Rev 中替换并更新为新链接。
---

# Clash Verge Rev 完整配置教程（Mihomo 内核、分流模板、TUN 与 DNS）

> **Answer-First 速通路径**：从官方 GitHub Releases 安装对应架构版本 → 在设置页核对并升级 **Mihomo** 内核 → 导入机场 Clash 标准订阅并设 24 小时自动刷新 → 用 **全局扩展配置（Merge）** 或 **脚本（Script）** 注入 AI/流媒体分流与 DNS 白名单 → 日常开 **规则模式（Rule）+ 系统代理**，开发终端与桌面应用按需开 **Service Mode + TUN** 或配置 `7897` 混合端口。

---

## 第一章：全平台安装与 Mihomo 内核核对

Clash Verge Rev 底层驱动 **Mihomo（原 Clash Meta）** 内核，支持 Windows、macOS 与 Linux（桌面横评见 [Windows 客户端库](/clients/windows/) 与 [macOS 客户端库](/clients/macos/)）。

### 1.1 按芯片架构选对安装包

| 系统 | 芯片架构 | 推荐安装包 | 启动注意点 |
|---|---|---|---|
| **Windows 10/11** | x64 / ARM64 | `x64-setup.exe` / `arm64-setup.exe` | 核对 Release 页 SHA256 后放行；管理员安装便于启 Service Mode |
| **macOS** | Apple Silicon / Intel | `aarch64.dmg` / `x64.dmg` | 若提示“无法验证开发者”，对官方正版执行 `sudo xattr -rd com.apple.quarantine "/Applications/Clash Verge.app"` |
| **Linux** | Ubuntu / Debian / Arch | `.deb` / `.rpm` / `AppImage` | 开启 TUN 前需授予 `cap_net_admin` 权限或安装 systemd 服务 |

### 1.2 核对并更新 Mihomo 内核

打开左侧 **设置 → Clash 内核**：确认启用最新 **Mihomo 稳定版**。若订阅含 **VLESS REALITY**、**Hysteria 2**、**SS-2022** 或 **AnyTLS**（如 [光速云 2026-08-19 实测](/brands/guangsuyun/) 中的 60×VLESS 与 10×电信 AnyTLS 专组），旧内核会报 `unsupported proxy type` 或静默丢节点。除非稳定版无法解析最新协议，否则无需切 Alpha 版。

---

## 第二章：订阅导入、定时刷新与持久化覆写原理

1. **防死循环导入**：在「订阅（Profiles）」粘贴机场 **Clash YAML 订阅链接** 导入并激活；右键卡片「编辑信息」，更新间隔设 `1440` 分钟（24 小时），**通过代理更新（With Proxy）保持关闭**，防止失效节点导致更新死循环。
2. **用覆写替代直改订阅**：直接修改原始订阅文件会在下次刷新时被覆盖清空。请将所有自定义规则写入 **全局扩展配置（Merge YAML）**，需要按地区正则自动建组时使用 **全局扩展脚本（Script）**。

---

## 第三章：开箱即用的生产级 Merge YAML 与 Script 分流模板

在左侧 **订阅（Profiles）** 页面底部的全局扩展区，右键编辑 **Merge** 或 **Script** 并粘贴下方模板保存刷新即可生效。

### 模板一：全局扩展配置（Merge YAML —— 拆分 AI、流媒体、直连与拦截）

```yaml
prepend-rules:
  # 本地私有网段与高敏国内直连
  - IP-CIDR,10.0.0.0/8,DIRECT,no-resolve
  - IP-CIDR,172.16.0.0/12,DIRECT,no-resolve
  - IP-CIDR,192.168.0.0/16,DIRECT,no-resolve
  - DOMAIN-SUFFIX,local,DIRECT
  - DOMAIN-SUFFIX,cmbchina.com,DIRECT
  - DOMAIN-SUFFIX,icbc.com.cn,DIRECT
  - DOMAIN-SUFFIX,12306.cn,DIRECT
  - DOMAIN-SUFFIX,steamcontent.com,DIRECT
  # OpenAI / ChatGPT 与 Claude 专用
  - DOMAIN-SUFFIX,openai.com,🤖 OpenAI
  - DOMAIN-SUFFIX,chatgpt.com,🤖 OpenAI
  - DOMAIN-SUFFIX,oaistatic.com,🤖 OpenAI
  - DOMAIN-SUFFIX,oaiusercontent.com,🤖 OpenAI
  - DOMAIN-SUFFIX,auth0.com,🤖 OpenAI
  - DOMAIN-SUFFIX,claude.ai,🤖 OpenAI
  - DOMAIN-SUFFIX,anthropic.com,🤖 OpenAI
  # Google Gemini / AI Studio 独立锁绿区
  - DOMAIN-SUFFIX,gemini.google.com,✨ Gemini
  - DOMAIN-SUFFIX,generativelanguage.googleapis.com,✨ Gemini
  - DOMAIN-SUFFIX,aistudio.google.com,✨ Gemini
  - DOMAIN-SUFFIX,deepmind.google,✨ Gemini
  # Netflix / Disney+ 流媒体分流
  - DOMAIN-SUFFIX,netflix.com,🎬 流媒体
  - DOMAIN-SUFFIX,nflxvideo.net,🎬 流媒体
  - DOMAIN-SUFFIX,disneyplus.com,🎬 流媒体
  - DOMAIN-SUFFIX,bamgrid.com,🎬 流媒体
  # 常见广告与遥测拦截
  - DOMAIN-SUFFIX,doubleclick.net,REJECT
  - DOMAIN-SUFFIX,googlesyndication.com,REJECT
  - DOMAIN-SUFFIX,googleadservices.com,REJECT
```

> **使用提示**：若单独使用 Merge，请把上述策略组名改为你的订阅已有组名；配合下方 Script 使用时，脚本会自动创建同名策略组并自动筛节点。

### 模板二：全局扩展脚本（Script —— 按地区正则自动建组）

```javascript
function main(config) {
  if (!config || !Array.isArray(config.proxies)) return config;
  const names = config.proxies.map((p) => p.name);
  const pick = (re) => {
    const m = names.filter((n) => re.test(n));
    return m.length ? m : ["DIRECT"];
  };
  const hk = pick(/香港|HK/i), sg = pick(/新加坡|狮城|SG/i);
  const jp = pick(/日本|JP/i), us = pick(/美国|US/i);
  const ai = pick(/新加坡|SG|美国|US|日本|JP/i);
  const gemini = pick(/新加坡|SG|马来|MY|土耳其|TR|美国|US/i);
  const url = "https://www.gstatic.com/generate_204";
  const groups = [
    { name: "🚀 香港低延迟", type: "url-test", url, interval: 300, tolerance: 50, proxies: hk },
    { name: "🇸🇬 新加坡自动", type: "url-test", url, interval: 300, tolerance: 50, proxies: sg },
    { name: "🤖 OpenAI", type: "select", proxies: ["🇸🇬 新加坡自动", ...ai] },
    { name: "✨ Gemini", type: "select", proxies: ["🇸🇬 新加坡自动", ...gemini] },
    { name: "🎬 流媒体", type: "select", proxies: [...us, ...jp, ...sg] },
  ];
  const ids = new Set(groups.map((g) => g.name));
  config["proxy-groups"] = [...groups, ...(config["proxy-groups"] || []).filter((g) => !ids.has(g.name))];
  return config;
}
```

### 实战区域映射范例（光速云 2026-08-19 实测数据参考）

对照本站归档的 [光速云 2026-08-19 多网实测](/brands/guangsuyun/)，最能说明为何要按业务分地区路由：

- **香港专线（20 节点）**：长沙电信实测 TLS RTT 仅 **20–31ms**、均速 35–42 MB/s；珠海联通 9Gbps 单线程 VLESS 普遍 **375–424 MB/s** 且支持 `UDP FullCone`，但当次 OpenAI 仅支持 APP(HK)、Gemini 失败。→ 绑定 **日常浏览、GitHub 与高速下载**。
- **新加坡组（10 节点）**：长沙电信与广西移动均速 **39–53 MB/s**，`Disney+/Netflix/YouTube/OpenAI/Gemini` 全绿解锁(SG)（注：珠海联通 VLESS 组中新加坡 YouTube 曾出现送中 CN）。→ 绑定 **✨ Gemini 与 🤖 OpenAI 主力组**。
- **美日组（各 10 节点）**：美国 10 节点全绿解锁 `YouTube/Netflix/Disney+/TikTok(US)/OpenAI(US)`；日本多数解锁 `Netflix/Disney+/OpenAI(JP)`。→ 绑定 **🎬 流媒体** 与 **🤖 OpenAI 备用池**。

---

## 第四章：Fake-IP 与 Redir-Host DNS 深度配置

DNS 配置不当是导致“网页打开慢半拍”“海外站点被本地宽带污染”“TUN 开启后国内直连域名打不开”的头号元凶。

### 4.1 Fake-IP vs Redir-Host 机制对比

| 特性维度 | Fake-IP（推荐默认） | Redir-Host（传统模式） |
|---|---|---|
| **工作原理** | 内核拦截 DNS 请求并立即返回 `198.18.0.1/16` 虚构 IP，真实域名解析延后交给落地节点 | 内核先向配置的上下游 DNS 服务器拿到真实 IP 后，再返回给本机应用程序 |
| **首包延迟** | **最低**（省去一次海外域名远端解析 RTT） | 略高（首次解析需等真实 IP 返回） |
| **防本地 DNS 污染** | **极强**（海外域名根本不经本地宽带 DNS） | 依赖正确配置加密 DoH/DoT 上游与 `fallback` |
| **兼容性注意点** | 极少数读取真实 IP 校验的内网 VPN、NAS 发现、NTP 与游戏反作弊需加 `fake-ip-filter` | 原生返回真实 IP，对所有局域网/特殊软件兼容性最高 |

### 4.2 可直接复制的 Mihomo 生产级 DNS 配置段

将以下 `dns:` 段合并入 **Merge YAML**，兼顾国内直连速度、海外防污染与局域网零冲突：

```yaml
dns:
  enable: true
  ipv6: false
  listen: 0.0.0.0:1053
  enhanced-mode: fake-ip
  fake-ip-range: 198.18.0.1/16
  default-nameserver: [223.5.5.5, 119.29.29.29]
  proxy-server-nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  nameserver:
    - https://dns.alidns.com/dns-query
    - https://doh.pub/dns-query
  fallback:
    - https://1.1.1.1/dns-query
    - https://dns.google/dns-query
  respect-rules: true
  fake-ip-filter:
    - "*.lan"
    - "*.local"
    - "time.*.com"
    - "ntp.*.com"
    - "+.stun.*.*"
    - "+.msftconnecttest.com"
    - "+.weixin.qq.com"
```

---

## 第五章：Service Mode 与 TUN 虚拟网卡三平台部署实操

需要让终端 CLI、Docker、Python、ChatGPT/Claude 桌面版或 Steam 全局走分流时，启用 TUN 模式最彻底：

- **Windows 10/11**：进入「设置 → 系统设置」，先点击 **服务模式（Service Mode）** 安装系统服务（UAC 授权后盾牌变绿），再开启 **TUN 模式**。协议栈保持 `mixed`（遇个别软件异常再试 `system` / `gvisor`），并关闭所有冲突的 VPN、杀毒网络盾与网游加速器。
- **macOS**：同样先安装并激活 **服务模式**（输入开机密码授权），再开 **TUN 模式** 创建 `utun` 网卡。MacBook 休眠唤醒后若偶发 5–10 秒断流，开关一次 TUN 或保持服务模式常驻即可缓解。
- **Linux**：安装 `.deb` / `.rpm` 并启用服务模式；若用 `AppImage` 手动运行，执行 `sudo setcap cap_net_admin,cap_net_bind_service=+ep /usr/bin/verge-mihomo` 授权，并确认 `resolvectl status` 与 `any:53` 劫持无冲突。

---

## 第六章：开发者实战 —— 混合端口 7897 与终端代理配置

不想常开 TUN 时，仅靠 Clash Verge Rev 默认 **混合端口 `127.0.0.1:7897`**（同时兼容 HTTP 与 SOCKS5）即可打通全部开发工具链。

### 6.1 Shell 一键开关（Zsh / Bash 与 PowerShell）

```bash
# 写入 ~/.zshrc 或 ~/.bashrc，输入 proxy_on / proxy_off 一键切换
proxy_on() {
  export HTTP_PROXY="http://127.0.0.1:7897" HTTPS_PROXY="http://127.0.0.1:7897" ALL_PROXY="socks5://127.0.0.1:7897"
  export NO_PROXY="localhost,127.0.0.1,::1,10.0.0.0/8,172.16.0.0/12,192.168.0.0/16,.local"
}
proxy_off() { unset HTTP_PROXY HTTPS_PROXY ALL_PROXY NO_PROXY; }
```

```powershell
# Windows PowerShell 临时启用并验证出口 IP
$env:HTTP_PROXY="http://127.0.0.1:7897"; $env:HTTPS_PROXY="http://127.0.0.1:7897"
curl.exe -s https://ipinfo.io/json
```

### 6.2 Git、npm、Python 与 Docker 常用命令

```bash
# 仅 GitHub 走代理，不影响内网 GitLab
git config --global http.https://github.com.proxy http://127.0.0.1:7897
# Git SSH 走 443 + SOCKS5：在 ~/.ssh/config 为 github.com 设置
# HostName ssh.github.com / Port 443 / ProxyCommand nc -X 5 -x 127.0.0.1:7897 %h %p

# npm 临时代理（用完可执行 npm config delete proxy https-proxy）
npm config set proxy http://127.0.0.1:7897 && npm config set https-proxy http://127.0.0.1:7897

# Python pip 单次走代理
pip install --proxy http://127.0.0.1:7897 openai anthropic google-genai
```

Docker Desktop 在 `Settings → Resources → Proxies` 填入 `http://127.0.0.1:7897`（容器内访问宿主机可用 `http://host.docker.internal:7897` 并开启 Allow LAN）。若配置后仍出现报错或无网，请立即查看 [故障排查手册](/guides/troubleshooting/)。

<AffiliateCta
  brand-name="光速云"
  affiliate-url="https://sahude.gsyvipaff.com/#/?code=keqgvT5Y"
  promo-code="AMM"
  headline="需要兼容 Clash Verge Rev（Mihomo）的测试订阅？"
  note="光速云提供 Clash 第三方标准订阅与自研端双支持，极速版 ¥25/月 168GB 适合按本教程低风险试跑分流与实测地区映射。"
  detail-url="/brands/guangsuyun/"
  :compact="true"
/>

---

## 常见问题解答

### Clash Verge Rev 导入订阅后应该选规则（Rule）还是全局（Global）？

绝大多数日常场景应保持规则模式（Rule），让国内网站直连、海外服务走代理、广告遥测拦截；仅在临时排查某域名是否漏走直连或验证单节点出口归属时短暂切换全局模式，测完立刻切回规则模式以免消耗多余流量并拖慢国内访问。

### 为什么在 Clash Verge Rev 里直接修改订阅 YAML 后，过一天自定义规则就消失了？

因为原始订阅文件会在自动更新或手动刷新时被机场远程下发的新 YAML 整份覆盖。正确做法是保持原始订阅只读，把所有自定义分流规则、策略组和 DNS 参数写入全局扩展配置（Merge）或全局扩展脚本（Script），即可实现节点随机场同步而规则永久保留。

### 为什么开启 Clash Verge Rev 后浏览器能上网，但终端命令行 git、npm 或 ChatGPT 桌面端不走代理？

许多命令行工具、Python 脚本和部分桌面应用默认不读取操作系统的 HTTP 系统代理设置。解决方法有两种：一是在 Clash Verge Rev 中安装 Service Mode 并开启 TUN 虚拟网卡接管系统全部 TCP/UDP 流量；二是在终端中手动导出指向 127.0.0.1:7897 的 HTTP_PROXY 与 HTTPS_PROXY 环境变量。

### Clash Verge Rev 的 Mihomo 稳定版内核和 Alpha 内核应该怎么选？

日常生产使用优先选择 Mihomo 稳定版，崩溃率最低且内存控制成熟；只有当你的机场订阅刚上线最新协议（例如新版 AnyTLS、最新 VLESS 扩展或特定加密套件）且稳定版报错无法解析时，才临时切换至 Mihomo Alpha 版本。

### Fake-IP 和 Redir-Host 两种 DNS 模式有什么区别，普通用户选哪个？

Fake-IP 会在本机立即返回一个 198.18.0.0/16 保留段虚拟 IP，几乎零解析延迟且彻底规避本地 DNS 污染，是绝大多数日常与 TUN 用户的首选；仅当某些依赖真实 IP 的局域网工具、内网 VPN 或老旧游戏反作弊受影响时，再把对应域名加入 fake-ip-filter 白名单或切回 Redir-Host。

### Windows 开启 TUN 模式后彻底打不开网页怎么办？

最常见原因是尚未安装 Service Mode（服务模式）导致内核无权限接管虚拟网卡，或者本机同时开启了公司 VPN、网游加速器或杀毒软件虚拟网卡产生路由表冲突。请先关闭其他所有 VPN 与加速器，在设置页安装并启动 Service Mode，再重新打开 TUN 开关。

### 为什么使用光速云等机场时香港节点延迟最低，却打不开 Gemini 或 ChatGPT 网页版？

OpenAI 与 Google Gemini 对香港地区存在平台侧地理限制。根据本站 2026-08-19 实测样本，光速云香港专线延迟虽低至 20–31ms，但当次实测 Gemini 失败且 OpenAI 仅限 APP；只需通过自定义分流把 Gemini 指向新加坡组、把 OpenAI 指向新加坡或美日组，日常浏览继续走香港专线即可兼得速度与可用性。

### Clash Verge Rev 默认代理端口是多少，HTTP 和 SOCKS5 需要分别记两个端口吗？

Clash Verge Rev 默认使用 7897 作为混合端口（mixed-port），同一个端口同时支持 HTTP、HTTPS 与 SOCKS5 协议，因此在浏览器扩展、git、curl、pip 或 Docker 中统一填写 127.0.0.1:7897 即可，无需分别记忆多个端口。

### 订阅链接泄露了怎么办？

订阅链接相当于你的明文流量凭证，切勿发到公开群聊或粘贴进陌生在线转换网站；若怀疑泄露，应立即登录机场后台点击重置订阅链接使旧凭证失效，随后在 Clash Verge Rev 中替换并更新为新链接。
