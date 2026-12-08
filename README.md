# myzjx.com

Xin 的个人博客和软件发布页。写软件开发、工具使用，也可以写日常想法。正式域名为 https://myzjx.com。

## 公开展示结构

首页直接列出最近 8 篇文章，`/posts/` 是全部文章；`/software/` 收录有公开发行包的软件和插件，详情页提供用途、安装要求、下载和开发记录。主导航只有「文章 / 软件」，不放自我介绍或履历；旧 `/about/` 地址跳转首页。保留日间/夜间主题和移动端 Dock。

软件资料以 `src/lib/software.ts` 为准；`verifiedAt` 只表示核对公开发行信息的日期，不表示运行过软件或完成设备验收。内容取舍和校正依据见 [内容约定](docs/blog-content.md)。

## 私人 Web 应用

私人应用中心位于 `/admin/apps/`，包含内容工作台、个人迭代系统入口和可自动保存到 D1 的云端便笺。每份私人应用文档支持修订版本、冲突拦截、历史恢复和 JSON 备份。安全边界、应用接入 API 见 [个人数字空间架构](docs/digital-space.md)。

该项目的前台与后台共享一个域名；Worker 校验 `/admin/*` 与 `/api/admin/*`，前端静态 shell 不包含私有数据。独立 app 可在 GitHub 仓库扩展，不允许在管理员同源环境里直接执行未经审查的上传脚本。

## 目录结构

- `src/components/BlogIndex.astro`：首页和归档共用的时间倒序文章列表。
- `src/pages/software/`：软件列表和发行详情；资料来自 `src/lib/software.ts`。
- `src/pages/posts/`：文章索引与详情路由。
- `src/content/blog/`：Markdown / MDX 文章。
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
npm run lint
npm test
npm run build
npm exec playwright install webkit
npm run verify:ui
```

`lint` 使用 Astro 的诊断检查，并将 warning 设为失败条件；项目没有另配 ESLint。`verify:ui` 使用本地构建和 Playwright WebKit，自动启动并关闭预览服务器，截图、日志留在忽略的 `artifacts/` 中。私人应用测试使用模拟 API，不访问生产数据，也不代替 iPhone 真机验收。

## 部署与接手

Vercel 自动部署 `main` 的静态页面，通过 `vercel.json` 将 API、登录、后台与媒体请求代理到独立的 production Worker。影响页面或 Worker 的 `main` 提交会触发 production 工作流，构建并部署同一提交的 Worker 静态资源，并等待 Vercel 与 Worker 的 `/__build.json` 构建 SHA 一致后通过。详情见 [部署文档](docs/deployment.md) 与 [验收清单](docs/acceptance.md)。
