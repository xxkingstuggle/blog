---
title: Route Lens：基于 Chrome MV3 与 SSE 流解析的模型路由核验扩展
pubDate: 2026-11-20
updatedDate: 2026-11-26
description: 在浏览器 Main World 与 Isolated World 之间建立受控握手闸门，旁路解析会话请求与 SSE 响应流字段，通过四态状态机与 Shadow DOM 侧栏实时核验模型路由。
kicker: CHROME MV3 & SSE STREAMING · 浏览器流式协议核验
kind: project
presentation: article
cover: ../../assets/projects/route-lens-cover.png
tags: [Chrome MV3, JavaScript, SSE 流解析, Shadow DOM]
---

排查 Web 端大模型会话路由与降级问题时，传统做法需要反复打开浏览器 `DevTools (F12)`，在海量请求中定位会话接口并逐行翻查 `text/event-stream`（SSE）分片里的模型元数据。[Route Lens](/software/route-lens/)（公开版 `v1.3.2`）将这一高频抓包对账动作封装为轻量的 Chrome Manifest V3 扩展，在页面右侧独立隔离侧栏中实时展示请求目标模型与服务端响应路由字段的比对结果。

<figure class="case-study-figure">
  <img src="/media/route-lens/rail-default-light.webp" alt="Route Lens 浅色模式右侧 Shadow DOM 窄栏展示模型路由对账" width="1600" height="1040" loading="lazy" decoding="async" />
  <figcaption>图 1 · Route Lens v1.3.2 右侧 Shadow DOM 隔离窄栏实时比对请求模型与 SSE 响应流字段。</figcaption>
</figure>

## 一、跨环境受控握手闸门与流缓冲确定性回收

在 Chrome Manifest V3 安全架构下，运行在 `Isolated World` 的内容脚本能读写 `chrome.storage.local` 配置，却无法直接观测宿主页面的 `window.fetch` 流；而运行在页面 `Main World` 的脚本可克隆观测请求流，却无权直接读取扩展存储。

为此我实现了**先确认、后采集**的双环境握手状态机：

1. **握手前零采集**：`Main World` 钩子注入后处于静默挂起态，直至收到 `Isolated World` 校验通过的启用信号后才挂载旁路克隆逻辑；用户关闭采集开关时，钩子立即解绑并清空当前内存记录，隐藏标签页保持零后台轮询。
2. **分片流安全回收与中断保底**：解析器对响应 `ReadableStream` 执行只读分支克隆（`response.clone()`），完全不阻塞页面原生渲染流；无论流正常闭合还是用户点击停止触发 `AbortError`，均在 `finally` 路径强制释放读取锁与缓冲区，并保留中断前已到达的路由字段证据。

## 二、四态路由一致性判定与零 innerHTML 安全门禁

服务端一次流式会话往往在不同分片中下发多个模型标识字段（如请求参数中的目标模型、响应头或事件帧中的 `model_slug`、`default_model_slug` 等）。为杜绝主观臆测，状态机将核验结果严格收敛为四种确定状态：

| 判定状态 | 触发条件 | 界面呈现与排障语义 |
| :--- | :--- | :--- |
| **字段一致** | 请求目标模型与服务端响应流下发的全部模型字段完全匹配 | 绿色就绪态，确认请求按预期模型路由执行 |
| **显式路由转换** | 请求动态路由入口（如 `auto`）或服务端明确返回不同于请求参数的单一目标模型 | 标注转换前后模型标识，直观识别自动路由或后端回退 |
| **服务端字段冲突** | 同一响应流内不同元数据位置报告的模型名称彼此矛盾 | 醒目告警并原样并列展示各原始字段值，留存排障证据 |
| **未报告 / 无法确认** | 静态历史页面无实时流或服务端未下发对应模型字段 | 严格标记为未确认，绝不根据正文风格猜测模型身份 |

在前端工程质量上，右侧窄栏完整封装于 `ShadowRoot` 内以隔绝宿主页面样式改版冲击；扩展内全部 **6 个界面（窄栏、Popup、Dashboard、Options 等）全面禁用 `innerHTML` / `eval`**，统一通过安全 DOM API 增量更新，并配套 **7 套共 32 项零依赖 `node:test` 自动化单测**与 `check.mjs` 静态安全及 10 语种字典对称性门禁。
