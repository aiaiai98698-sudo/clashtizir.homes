export interface BrandRegionMetric {
  region: string
  sampleNode: string
  rttMs: string
  avgMb: number | null
  peakMb: number
  note: string
}

export interface BrandObservatoryProfile {
  brandId: string
  brandName: string
  subtitle: string
  testedTimeCst: string
  protocol: string
  backend: string
  metricMode: 'avg_and_peak' | 'peak_primary'
  maxScaleMb: number
  regions: BrandRegionMetric[]
  anomalies: string[]
  disclaimer: string
}

export const BRAND_OBSERVATORY_PROFILES: Record<string, BrandObservatoryProfile> = {
  worryfree: {
    brandId: 'worryfree',
    brandName: '无忧链接',
    subtitle: '50 节点 9Gbps 32线程晚高峰测速 + 御三家流媒体解锁双原图提炼',
    testedTimeCst: '2026-07-18 21:40 / 21:47 CST（晚高峰）',
    protocol: 'VLESS',
    backend: '珠海联通 9Gbps 32线程 [A11-32]',
    metricMode: 'avg_and_peak',
    maxScaleMb: 660,
    regions: [
      { region: '香港组（HKG-04）', sampleNode: '香港HKG - 04', rttMs: '113ms TLS', avgMb: 554.59, peakMb: 601.98, note: 'HKG-12 峰值 638.48 MB/s，全组 FullCone' },
      { region: '新加坡组（SIN-01）', sampleNode: '新加坡SIN - 01', rttMs: '129ms TLS', avgMb: 352.70, peakMb: 446.19, note: '其余多节点 117–239 MB/s；SIN-02 异常' },
      { region: '日本组（TYO-05）', sampleNode: '日本TYO - 05', rttMs: '155ms TLS', avgMb: 198.31, peakMb: 408.61, note: '全组 60–198 MB/s，FullCone' },
      { region: '台湾组（TPE-05）', sampleNode: '台湾TPE - 05', rttMs: '269ms TLS', avgMb: 94.72, peakMb: 110.78, note: '全组 65–94 MB/s，FullCone' },
      { region: '美国组（LAX-02）', sampleNode: '美国LAX - 02', rttMs: '243ms TLS', avgMb: 18.13, peakMb: 56.52, note: '美西 10 节点均速 12.13–18.13 MB/s' },
    ],
    anomalies: [
      '如实披露：新加坡 SIN-02 当次测速仅 17.59 KB/s（峰值 175.93 KB/s）；新加坡 SIN-04 UDP 为 Unknown，SIN-03 为 RestrictedCone。',
      '御三家流媒体（21:47 实测）：49/50 节点解锁对应区 YouTube/Netflix/Disney+，但香港 HKG-01 当次 YouTube 显示送中(CN)；该图不含 ChatGPT/Gemini 检测列。',
    ],
    disclaimer: '数据直接提取自 2026-07-18 晚间两张原始试验性截图，1 MB/s = 8 Mbps，不代表长期或全运营商承诺。',
  },
  breezenet: {
    brandId: 'breezenet',
    brandName: '微风网络',
    subtitle: '50 节点 9Gbps 32线程 VLESS 傍晚实测原图提炼',
    testedTimeCst: '2026-07-19 18:38:20 CST',
    protocol: 'VLESS',
    backend: '珠海联通 9Gbps 32线程 [A11-32]',
    metricMode: 'avg_and_peak',
    maxScaleMb: 640,
    regions: [
      { region: '香港组（香港05）', sampleNode: '香港 05', rttMs: '97ms TLS', avgMb: 546.20, peakMb: 602.27, note: '香港06 峰值 619.64 MB/s，15 节点全 FullCone' },
      { region: '新加坡组（新加坡06）', sampleNode: '新加坡 06', rttMs: '95ms TLS', avgMb: 401.25, peakMb: 446.39, note: '10 节点均速 135–401 MB/s，部分 UDP Unknown' },
      { region: '日本组（日本04）', sampleNode: '日本 04', rttMs: '143ms TLS', avgMb: 257.97, peakMb: 382.99, note: '多数 79–257 MB/s；日本05 当次异常' },
      { region: '台湾组（台湾04）', sampleNode: '台湾 04', rttMs: '204ms TLS', avgMb: 103.00, peakMb: 113.63, note: '台湾04/05 为 RestrictedCone；台湾02 为 0B' },
      { region: '美国组（美国03）', sampleNode: '美国 03', rttMs: '247ms TLS', avgMb: 21.03, peakMb: 90.60, note: '美国 10 节点均速 9.90–21.03 MB/s，全 FullCone' },
    ],
    anomalies: [
      '如实披露：台湾02 当次测速为 0.00B，日本05 当次仅 8.00 KB/s（峰值 80.00 KB/s）。',
      '美国 10 节点在本次珠海联通 9Gbps 测试中均速集中在 9.90–21.03 MB/s，与港新日存在明显差距；无独立流媒体/AI 解锁截图。',
    ],
    disclaimer: '数据直接提取自 2026-07-19 18:38 原始测速图（2091×3192 PNG），单日快照不构成长期稳定性承诺。',
  },
  flycat: {
    brandId: 'flycat',
    brandName: '飞猫云',
    subtitle: '64 节点 32线程上午实测原图提炼（以清洁的最大速度列为绘图基准）',
    testedTimeCst: '2026-08-11 08:52:30 CST（非晚高峰）',
    protocol: 'Shadowsocks',
    backend: '珠海联通 5Gbps 32线程（MAI-TEST-BOT）',
    metricMode: 'peak_primary',
    maxScaleMb: 100,
    regions: [
      { region: '新加坡组（新加坡01）', sampleNode: '新加坡01', rttMs: '51ms RTT', avgMb: null, peakMb: 86.47, note: '10 节点最大速度 60.98–86.47 MB/s' },
      { region: '日本组（日本08）', sampleNode: '日本08', rttMs: '72ms RTT', avgMb: null, peakMb: 86.16, note: '10 节点最大速度 55.28–86.16 MB/s' },
      { region: '台湾组（台湾03）', sampleNode: '台湾03', rttMs: '45ms RTT', avgMb: null, peakMb: 83.30, note: '5 节点最大速度 65.21–83.30 MB/s' },
      { region: '香港专线（香港19）', sampleNode: '香港专线19', rttMs: '22ms RTT', avgMb: null, peakMb: 81.00, note: '20 节点 RTT 16–26ms，最大速度 59.57–81.00 MB/s' },
      { region: '美国组（美国09）', sampleNode: '美国09', rttMs: '162ms RTT', avgMb: null, peakMb: 80.48, note: '10 节点最大速度 62.62–80.48 MB/s' },
      { region: '欧洲/东南亚冷门', sampleNode: '法国01 / 德国01 / 泰国01', rttMs: '190–289ms', avgMb: null, peakMb: 24.15, note: '法国 24.15、英国 18.71、泰国 6.42、德国 3.45 MB/s' },
    ],
    anomalies: [
      '特别透明校验：飞猫云 2026-08-11 原图左侧「平均速度」列存在肉眼可见的小数点渲染偏移（例如显示 735.2MB 而同节点最大速度为 81.00MB），因此本站严格采用右侧数值清晰无异常的「最大速度」列作图，绝不误报虚高均速。',
      '采集时间为上午 08:52（非晚高峰），且欧洲（德国01 3.45 MB/s）与泰国01（6.42 MB/s，HTTP 2544ms）明显偏慢，UDP 全列显示 Unknown。',
    ],
    disclaimer: '数据提取自 2026-08-11 08:52 原始截图，因原图平均列存在小数位渲染异常已仅以最大速度列制图并公开说明。',
  },
  xingdaomeng: {
    brandId: 'xingdaomeng',
    brandName: '星岛梦',
    subtitle: '55 节点 32线程凌晨实测原图提炼（珠海联通 5Gbps）',
    testedTimeCst: '2026-08-11 01:48:13 CST（凌晨空载时段）',
    protocol: 'Shadowsocks',
    backend: '珠海联通 5Gbps 32线程（耗流 15.1GB）',
    metricMode: 'avg_and_peak',
    maxScaleMb: 90,
    regions: [
      { region: '香港组（香港02）', sampleNode: 'HK｜香港｜02', rttMs: '26ms RTT', avgMb: 69.76, peakMb: 78.71, note: '19 有效节点 54–69 MB/s；香港01 为 0B' },
      { region: '新加坡组（新加坡02）', sampleNode: 'SG｜新加坡｜02', rttMs: '74ms RTT', avgMb: 65.87, peakMb: 71.07, note: '新加坡03 峰值 73.79 MB/s；新加坡08 仅 8.22 MB/s' },
      { region: '日本组（日本02）', sampleNode: 'JP｜日本｜02', rttMs: '83ms RTT', avgMb: 53.87, peakMb: 62.75, note: '日本09 峰值 64.26 MB/s；日本04/05 约 26 MB/s' },
      { region: '台湾组（台湾04）', sampleNode: 'TW｜台湾｜04', rttMs: '259ms RTT', avgMb: 46.25, peakMb: 64.26, note: '台湾02 仅 13.40 MB/s，台湾03 仅 5.89 MB/s' },
      { region: '美国组（美国04）', sampleNode: 'US｜美国｜04', rttMs: '172ms RTT', avgMb: 33.64, peakMb: 39.71, note: '10 节点均速 14.20–33.64 MB/s，峰值最高 60.29 MB/s' },
    ],
    anomalies: [
      '采集时间为凌晨 01:48（低负载时段），不能等同于晚 21:00 高峰表现。',
      '如实披露：香港01 当次为 0B，台湾03 仅 5.89 MB/s（HTTP 699ms），新加坡08 仅 8.22 MB/s，UDP 全列 Unknown。',
    ],
    disclaimer: '数据提取自 2026-08-11 01:48 原始截图，凌晨低负载快照仅供参考。',
  },
  weitu: {
    brandId: 'weitu',
    brandName: '唯兔云',
    subtitle: '55 节点 BGP-IEPL 32线程午后实测原图提炼',
    testedTimeCst: '2026-08-11 13:55:08 CST',
    protocol: 'Shadowsocks',
    backend: '珠海联通 5Gbps 32线程（耗流 15.6GB）',
    metricMode: 'avg_and_peak',
    maxScaleMb: 100,
    regions: [
      { region: '香港组（BGP-IEPL01）', sampleNode: 'ss-HK-香港BGP-IEPL01', rttMs: '30ms RTT', avgMb: 65.38, peakMb: 73.79, note: '20 节点全通，均速 40.75–65.38 MB/s，RTT 19–30ms' },
      { region: '新加坡组（BGP-IEPL05）', sampleNode: 'ss-SG-新加坡BGP-IEPL05', rttMs: '67ms RTT', avgMb: 63.34, peakMb: 67.40, note: '其余有效节点 26–58 MB/s；新加坡07 为 0B' },
      { region: '日本组（BGP-IEPL04）', sampleNode: 'ss-JP-日本BGP-IEPL04', rttMs: '75ms RTT', avgMb: 61.80, peakMb: 74.48, note: '9 节点全通，均速 45.48–61.80 MB/s' },
      { region: '美国组（BGP-IEPL06）', sampleNode: 'ss-US-美国BGP-IEPL06', rttMs: '179ms RTT', avgMb: 60.82, peakMb: 85.30, note: '美国01 峰值 92.83 MB/s，多数均速 48–60 MB/s' },
      { region: '台湾组（BGP-IEPL02）', sampleNode: 'ss-TW-台湾BGP-IEPL02', rttMs: '116ms RTT', avgMb: 52.61, peakMb: 62.46, note: '5 节点全通，均速 39.90–52.61 MB/s' },
    ],
    anomalies: [
      '如实披露：马来西亚01、马来西亚02 以及 新加坡 BGP-IEPL07 当次测速均为 0B。',
      '原图协议列显示 Shadowsocks（并非全部 Trojan），采集于午后 13:55 非晚高峰，UDP 全列 Unknown。',
    ],
    disclaimer: '数据提取自 2026-08-11 13:55 原始截图，节点标注 BGP-IEPL 属于订阅命名信息。',
  },
  ermaoyun: {
    brandId: 'ermaoyun',
    brandName: '二猫云',
    subtitle: '63 节点 32线程上午实测原图提炼（珠海联通 5Gbps）',
    testedTimeCst: '2026-08-11 10:45:27 CST',
    protocol: 'Shadowsocks',
    backend: '珠海联通 5Gbps 32线程（耗流 26.0GB）',
    metricMode: 'avg_and_peak',
    maxScaleMb: 120,
    regions: [
      { region: '香港组（香港02）', sampleNode: '香港02', rttMs: '31ms RTT', avgMb: 91.19, peakMb: 95.16, note: '20 节点全通，多数 82–91 MB/s，RTT 24–31ms' },
      { region: '新加坡组（新加坡07）', sampleNode: '新加坡-07', rttMs: '75ms RTT', avgMb: 88.44, peakMb: 98.60, note: '新加坡-08 峰值 111.74 MB/s，10 节点全通 72–88 MB/s' },
      { region: '日本组（日本03）', sampleNode: '日本-03', rttMs: '79ms RTT', avgMb: 87.65, peakMb: 103.35, note: '日本-01 峰值 107.68 MB/s，10 节点 54–87 MB/s' },
      { region: '台湾组（台湾02）', sampleNode: '台湾-02', rttMs: '132ms RTT', avgMb: 79.92, peakMb: 107.74, note: '5 节点均速 60.92–79.92 MB/s' },
      { region: '美国组（美国06）', sampleNode: '美国-06', rttMs: '173ms RTT', avgMb: 74.31, peakMb: 105.07, note: '美国-01 峰值 110.56 MB/s；美国-09 仅 20.65 MB/s' },
      { region: '欧洲/冷门组（法国01）', sampleNode: '法国-01', rttMs: '207ms RTT', avgMb: 40.27, peakMb: 57.61, note: '德国 17.37 MB/s；英/土/泰出现异常' },
    ],
    anomalies: [
      '如实披露：冷门节点中 土耳其-01 为 0B、英国-01 仅 483.00B、泰国-01 仅 45.31 KB/s（HTTP 2038ms）、巴西-01 为 6.88 MB/s。',
      '测试时间为上午 10:45（非晚高峰），不能替代晚高峰验证，且无流媒体/AI 解锁原图。',
    ],
    disclaimer: '数据提取自 2026-08-11 10:45 原始截图，完整保留全部亚太高速区与欧美冷门异常节点。',
  },
  u1s1: {
    brandId: 'u1s1',
    brandName: 'U1S1',
    subtitle: '65 节点 32线程「晚高峰 22:33」实测原图提炼',
    testedTimeCst: '2026-08-11 22:33:29 CST（真实晚高峰）',
    protocol: 'Shadowsocks',
    backend: '珠海联通 5Gbps 32线程（耗流 27.7GB）',
    metricMode: 'avg_and_peak',
    maxScaleMb: 135,
    regions: [
      { region: '日本组（日本02）', sampleNode: '日本02', rttMs: '194ms RTT', avgMb: 110.16, peakMb: 123.31, note: '日本04 峰值 126.09 MB/s，10 节点均速 80–110 MB/s' },
      { region: '新加坡组（新加坡10）', sampleNode: '新加坡10', rttMs: '70ms RTT', avgMb: 107.52, peakMb: 113.87, note: '9 节点破 99–107 MB/s；新加坡01 仅 17.35 MB/s' },
      { region: '香港专线（香港19）', sampleNode: '香港专线19', rttMs: '15ms RTT', avgMb: 106.84, peakMb: 107.77, note: '19 节点 96–106 MB/s；香港20 HTTP 3561ms' },
      { region: '台湾组（台湾01）', sampleNode: '台湾01', rttMs: '141ms RTT', avgMb: 100.48, peakMb: 108.92, note: '台湾02 峰值 114.85 MB/s；台湾03 为 30.24 MB/s' },
      { region: '美国组（美国02）', sampleNode: '美国02', rttMs: '163ms RTT', avgMb: 67.63, peakMb: 99.52, note: '分化明显：美国07 峰值 119 MB/s，但 5 个美节点仅 5–6 MB/s' },
    ],
    anomalies: [
      '珍贵的 22:33 晚高峰实测样本：港/日/新/台头部节点晚高峰吞吐强悍（多节点破 100 MB/s），但美国组分层严重（美国01/03/04/05/08 均速仅 5.37–6.03 MB/s）。',
      '如实披露：香港专线20 HTTP 延迟异常达 3561ms，日本08 RTT 955ms，泰国01 仅 7.28 MB/s，土耳其01 仅 4.96 MB/s，序号65异常项仅 61.34 KB/s。',
    ],
    disclaimer: '数据提取自 2026-08-11 22:33 晚高峰原始截图，单日单端实测不代表全运营商表现。',
  },
  yifanyun: {
    brandId: 'yifanyun',
    brandName: '一翻云',
    subtitle: '55 节点 32线程凌晨实测原图提炼（珠海联通 5Gbps）',
    testedTimeCst: '2026-08-11 00:21:30 CST（凌晨空载时段）',
    protocol: 'Shadowsocks',
    backend: '珠海联通 5Gbps 32线程（耗流 23.8GB）',
    metricMode: 'avg_and_peak',
    maxScaleMb: 160,
    regions: [
      { region: '香港组（香港12）', sampleNode: 'HK｜香港｜12', rttMs: '22ms RTT', avgMb: 92.27, peakMb: 95.27, note: '香港19 峰值 98.24 MB/s；香港01 为 0B，香港11 为 42.7 MB/s' },
      { region: '新加坡组（新加坡01）', sampleNode: 'SG｜新加坡｜01', rttMs: '59ms RTT', avgMb: 89.00, peakMb: 95.16, note: '新加坡09 峰值 113.12 MB/s；新加坡03/05/06/10 约 29–32 MB/s' },
      { region: '日本组（日本01）', sampleNode: 'JP｜日本｜01', rttMs: '79ms RTT', avgMb: 86.53, peakMb: 105.25, note: '日本04 峰值 121.14 MB/s；日本03 仅 26.45 MB/s' },
      { region: '台湾组（台湾01）', sampleNode: 'TW｜台湾｜01', rttMs: '100ms RTT', avgMb: 82.81, peakMb: 104.04, note: '台湾03 仅 25.82 MB/s，台湾05 HTTP 627ms' },
      { region: '美国组（美国07）', sampleNode: 'US｜美国｜07', rttMs: '161ms RTT', avgMb: 81.67, peakMb: 130.19, note: '美组 10 节点全通 61–81 MB/s，美国09 峰值达 149.82 MB/s' },
    ],
    anomalies: [
      '如实披露：香港01 当次为 0B，新加坡与日本部分节点在 26–32 MB/s 区间明显低于同区头部节点。',
      '采集时间为凌晨 00:21 空载时段；虽品牌资料含 VLESS/SS/Hysteria 2 三协议，但本次原图仅覆盖 Shadowsocks。',
    ],
    disclaimer: '数据提取自 2026-08-11 00:21 原始截图，凌晨样本不代表晚高峰表现。',
  },
}
