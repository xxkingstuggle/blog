---
title: myzjx.com 全栈架构：单域名边缘代理、Worker 鉴权与 D1 乐观锁同步
pubDate: 2026-11-25
updatedDate: 2026-12-06
description: 在单一域名下同源承载公开静态作品集与受控云端工作台：结合 Vercel 边缘重写、Cloudflare Workers OAuth/CSRF 门禁、D1 CAS 乐观锁并发冲突拦截及双端构建 SHA 一致性校验。
kicker: FULL-STACK CLOUD ARCHITECTURE · 单域名双空间工程实践
kind: project
presentation: feature
featured: true
tags: [Cloudflare Workers, D1, Astro, 全栈架构, 并发控制]
---

`myzjx.com` 并非纯静态模板博客，而是一套在**同一正式域名下同源运行「公开作品集前台」与「受控私有云端应用中心（内容发布台、迭代看板与云端便笺）」**的全栈 Web 系统。

采用单域名双空间设计的核心目标，是既让公开页面享受静态 CDN 的极速首屏与零冷启动，又让日常跨手机、电脑高频使用的私有工具共享同源 Cookie 会话与统一设计语言，无需维护多套独立子域名与跨域鉴权配置。

<figure class="case-study-figure">
  <img src="/media/diagrams/single-domain-cloud-architecture.svg" alt="myzjx.com 单域名边缘代理、Worker 鉴权与 D1 乐观锁架构图" width="1280" height="720" loading="eager" decoding="async" />
  <figcaption>图 1 · myzjx.com 全栈拓扑：Vercel 边缘路由分流、Cloudflare Worker OAuth/CSRF 安全门禁、D1 CAS 乐观锁状态机与双端 SHA 一致性门禁。</figcaption>
</figure>

## 一、同源边缘路由分流与零私密静态壳隔离

全站由 Astro 构建静态前端并部署至 Vercel，通过 `vercel.json` 显式路由规则将 `/admin/*`、`/api/admin/*` 与 GitHub OAuth 登录回调流量透明代理至独立的生产环境 Cloudflare Worker：

| 访问路径与层级 | 承载运行时 | 安全与数据隔离机制 |
| :--- | :--- | :--- |
| **`/` · `/software/*` · `/posts/*`** | Vercel 全球边缘静态 CDN | 纯静态 HTML/CSS 与按需轻量交互脚本；构建期执行 `verify-media-budget.mjs` 强控资源体积 |
| **`/admin-shell/*`（UI 骨架层）** | Astro 静态构建产物 | **零私密数据铁律**：静态壳仅包含表单与界面骨架，仓库完整文章与草稿目录绝不生成到 `public/`，仅编入 Worker 私有绑定 |
| **`/admin/*` · `/api/admin/*`** | Cloudflare Worker + D1 | 全部请求前置执行 `requireAdmin()` 校验 GitHub OAuth 会话；所有写接口强制双重核验 `Origin` 与 `X-CSRF-Token` |

即便外部请求直接访问静态壳路径，拿到的也只是无数据的空界面骨架；未通过 Worker 管理员会话与 CSRF 校验的请求无法触达任何 D1 记录或私有仓库内容，且这套边界由 `tests/worker/security.test.ts` 自动化回归单测锁死。

## 二、跨端防静默覆盖：D1 原子历史快照与 CAS 乐观锁

在手机与桌面端交替编辑云端文档（如 `/admin/apps/studio-notes/`）时，最危险的数据事故是**旧标签页后台唤醒触发自动保存，静默覆盖另一台设备刚刚提交的新内容**。

为此，我在 `migrations/0004_private_app_documents.sql` 与 `worker/app-state.ts` 中设计了通用的版本化文档状态机：以 `(owner, app_id, doc_key)` 为复合主键维护递增版本号 `revision`，并通过 `D1.batch` 在同一原子事务中同步写入主表与不可变历史快照表 `app_document_history`。核心更新语句强制采用 **CAS（Compare-And-Swap）乐观锁**：

```sql
UPDATE app_documents
SET content_json = ?, revision = ?, updated_at = ?
WHERE owner = ? AND app_id = ? AND doc_key = ? AND revision = ?
```

每次客户端发起 `PUT` 保存时必须携带本地基准版本号 `expectedRevision`：

1. **版本一致**：原子更新主表并追加历史快照，返回最新 `revision`，前端清除未同步标记。
2. **版本冲突（`HTTP 409 revision_conflict`）**：当另一台设备已抢先推进云端版本号时，上述 `UPDATE` 影响行数为 `0`，Worker 立即拒绝覆盖并返回 `409` 及云端最新文档快照。
3. **离线与冲突双保险**：前端捕获 `409` 或网络中断时，立即将当前未同步草稿持久化至本地 `localStorage` 恢复槽，并提供「导出本地草稿备份」「对比加载云端最新版」与「按历史修订号一键回滚」操作，彻底杜绝跨设备静默丢字。

## 三、工程红线与双端构建 SHA 一致性发布门禁

为确保个人云端基础设施长期稳定可控，系统在代码与 CI/CD 层面固化了三条硬门禁：

- **严禁同源执行未审查外部 HTML**：所有挂载在 `/admin/apps/*` 下的工具共享最高管理会话权限，严禁上传渲染任意外部富文本或未审查脚本，新增工具必须经 Git 仓库代码审查与单测构建上线。
- **载荷边界硬限流**：`worker/app-state.ts` 在流式读取阶段严格限制单文档 JSON 体积上限（`128 KiB`）与合法标识符正则（`/^[a-z][a-z0-9-]{0,63}$/`），防止异常请求撑爆轻量状态存储。
- **Vercel × Worker 双端 SHA 一致性验收**：每次合入 `main` 触发生产流水线（`.github/workflows/deploy-production.yml`）时，自动依次执行类型检查、全套单测、构建、D1 远端迁移与 Worker 部署，最终由 `scripts/verify-release.mjs` 分别轮询核对 Vercel 前台与 Cloudflare Worker 暴露的 `/__build.json` 提交 SHA 完全一致后，整套发布才算闭环通过。
