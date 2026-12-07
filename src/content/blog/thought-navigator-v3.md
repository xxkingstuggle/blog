---
title: 思路导航 V3：防上下文污染的模块化 Agent 技能按需路由
pubDate: 2026-11-24
updatedDate: 2026-12-06
description: 针对长系统提示词易引发上下文污染与机械套模板的痛点，基于「意图识别 → 渐进式按需挂载/直通 → 显式停止条件」封装 25 类标准化 Agent 工作流插件。
kicker: AGENT WORKFLOW ROUTING · 渐进式披露路由设计
kind: project
presentation: article
cover: ../../assets/projects/thought-navigator-shot.png
tags: [AI Agent, Skill 路由, Codex, 上下文治理]
---

在日常使用 Codex 与 Claude Code 处理需求拆解、架构排雷和方案对比时，如果把几十套分析规程全量塞进全局系统提示词（`AGENTS.md` / System Prompt），会立刻带来两个工程副作用：**一是无关规则长期挤占上下文窗口并稀释模型对核心代码与日志的注意力；二是面对简单明确的开发排障任务时，模型容易机械套用多轮访谈模板，拖慢交付节奏**。

[思路导航 V3](/software/thought-navigator/)（公开版 `v3.0.1`）通过模块化拆分与渐进式披露（Progressive Disclosure）路由层解决了这一矛盾：将 **1 个统一路由总入口**与 **25 个独立标准化工作流模块**解耦，实现按需挂载与零损耗直通。

<figure class="case-study-figure">
  <img src="/media/thought-navigator-v3/codex-routing-live.webp" alt="思路导航 V3 在 Codex 宿主中的意图识别与按需挂载界面" width="1600" height="1040" loading="lazy" decoding="async" />
  <figcaption>图 1 · 思路导航 V3 在 Codex 宿主中根据当前问题缺口按需挂载目标模块。</figcaption>
</figure>

## 一、双路径分流：允许「零损耗直通」的按需路由

早期版本曾尝试用固定分类决策树串联多个框架，但在真实工程场景中，用户问题往往混杂着事实核查、故障定位与方案取舍。固定流水线不仅冗长，还经常在缺乏基础事实时空转输出套话。

`v3.0.1` 将路由逻辑收敛为清晰的双路径分流状态机：

<figure class="case-study-figure">
  <img src="/media/thought-navigator-v3/02-routing-decision.svg" alt="思路导航双路径路由判定与显式停止条件示意图" width="1280" height="720" loading="lazy" decoding="async" />
  <figcaption>图 2 · 路由决策链路：前置评估普通直接处理是否足够，按需加载单一最匹配模块并在达成收敛判据后停机。</figcaption>
</figure>

1. **日常会话零注入**：路由总入口仅在用户显式调用（如 `@思路导航`）时激活，平时写代码、查日志不加载任何额外方法文本。
2. **直通优先判定**：激活后先判断当前请求是否属于明确执行或事实查询——若是，直接给出答案或排障动作，绝不强套分析框架；若缺少关键现场证据，则优先要求补齐事实。
3. **单点精准挂载**：仅当确认存在方案权衡（如挂载 `steelman-both-sides` 双向钢人）、上线前排雷（如挂载 `inversion` 逆向法）或模糊目标验证（如挂载 `minimum-experiment` 最小实验）时，才按轻量目录索引读取对应的单个 `SKILL.md` 正文。

## 二、显式停止条件与跨宿主标准化封装

路由层不仅负责「何时加载」，同样严格约束「何时停止」，防止 Agent 陷入无休止的追问循环：

| 设计维度 | 传统全量提示词库 | 思路导航 V3 模块化路由架构 |
| :--- | :--- | :--- |
| **上下文开销** | 数千字规则常驻全局窗口，持续干扰代码与日志推理 | 目录索引与正文分离，按需单点读取目标 `SKILL.md` |
| **启动门槛** | 需人工预先从几十个框架中挑选名称 | 直接输入业务或工程卡点，由路由层完成缺口匹配（亦支持点名直调） |
| **收敛与停机控制** | 缺乏退出边界，易连续串联多套模板产出冗长套话 | 每个模块硬性定义交付产物（如防护动作、验证首步）与停机判据，达标即退 |
| **升级与多端复用** | 散落在各客户端私有配置中，改一处漏多处 | 标准插件 Manifest + 25 个独立目录（含旧标识兼容转发入口）+ SHA-256 发布校验 |
