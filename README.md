# myzjx.com

Xin 的工程与交付作品集网站：聚焦 B2B2C SaaS 项目交付、多渠道大模型高可用 API 网关运维、跨端系统工程与全栈云端架构。正式域名为 https://myzjx.com。

## 公开展示结构

首页分层展示 **3 项核心业务交付与基础设施架构代表作**（100+ 校区 AI 教育 SaaS 交付、15+ 渠道大模型高可用 API 网关、myzjx.com 单域名全栈云端工作台）与 **3 项已公开发布安装包的软件及工作流工具**（`USB LinkMic v4.0.18` 领衔，配套 `思路导航 V3` 与 `Route Lens`）；`/posts/` 索引全部 6 篇深度实战复盘，`/about/` 展示完整履历与能力矩阵。全站支持日间/夜间主题、移动端 Dock 和兼容浏览器上的页面转场。

产品资料与发行校验以 `src/lib/software.ts` 为准。

## 私人 Web 应用

私人应用中心位于 `/admin/apps/`，包含内容工作台、个人迭代系统入口和可自动保存到 D1 的云端便笺。每份私人应用文档支持修订版本、冲突拦截、历史恢复和 JSON 备份。安全边界、应用接入 API 见 [个人数字空间架构](docs/digital-space.md)。

该项目的前台与后台共享一个域名；Worker 校验 `/admin/*` 与 `/api/admin/*`，前端静态 shell 不包含私有数据。独立 app 可在 GitHub 仓库扩展，不允许在管理员同源环境里直接执行未经审查的上传脚本。

## 目录结构

- `src/pages/index.astro`：首页核心业务架构与跨端软件分层门面。
- `src/pages/software/`：工程交付与开源软件总览及产品发行详情；资料来自 `src/lib/software.ts`。
- `src/pages/posts/`：实战架构复盘索引与文章详情路由。
- `src/content/blog/`：Markdown / MDX 实战案例原文。
- `public/media/diagrams/`：业务分诊、高可用网关与全栈架构矢量图解。
- `src/components/article/`：正文、目录、媒体和上下篇导航。
- `src/pages/admin-shell/apps/`：受 Worker 认证保护的私人应用静态 shell。
- `worker/app-state.ts` / `migrations/0004_private_app_documents.sql`：跨设备文档 CAS 乐观锁和版本历史。
- `worker/index.ts`：GitHub OAuth、草稿、发布、评论和友链 API。

## 开发与验证

需要 Node.js >=22.12.0（CI 使用 Node 22），使用 `package-lock.json` 和项目本地 npm 依赖。按 `AGENTS.md`，开发服务器使用后台模式：

```sh
npm ci
npm exec astro dev -- --background
npm exec astro dev -- status
npm exec astro dev -- logs
npm exec astro dev -- stop
npm run check
npm test
npm run build
```

## 部署与接手

Vercel 自动部署 `main` 的静态页面，通过 `vercel.json` 将 API、登录、后台与媒体请求代理到独立的 production Worker。影响页面或 Worker 的 `main` 提交会触发 production 工作流，构建并部署同一提交的 Worker 静态资源，并等待 Vercel 与 Worker 的 `/__build.json` 构建 SHA 一致后通过。详情见 [部署文档](docs/deployment.md) 与 [验收清单](docs/acceptance.md)。
