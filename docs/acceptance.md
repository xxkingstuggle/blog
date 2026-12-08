# 上线前验收清单

以下是发布要求，不代表已逐项验收；远端部署的历史核对及未闭合项见 [部署文档](deployment.md#当前只读核对2026-11-01)。本地界面回归不代表已经发布。

## Staging

- `npm run check`、`npm run lint`、`npm test`、`npm run build`、`npm run verify:ui` 和 `git diff --check` 全部通过。
- 推送 `cms-staging` 后 GitHub Actions 成功；`/__build.json` 的 `commitSha` 等于该次提交 SHA，且 `dirty` 为 `false`。
- 未登录访问 `/admin/` 由 Worker 返回固定品牌登录页；登录按钮再发起 GitHub OAuth。只允许 `xxkingstuggle`，退出后旧会话失效。
- Astro 管理界面静态壳位于 `/admin-shell/`，不得恢复 `/admin/index.html`，否则 Vercel 文件优先级会绕过 `/admin/` Worker 重写；所有后台数据和操作仍由 Worker 会话/CSRF 校验。
- 草稿并发版本冲突返回 409；GitHub 源文件 SHA 冲突不覆盖内容；部署未确认时不显示 `published`。
- 评论拒绝超大 body、错误 Content-Type、错误 Origin、非法 slug 和超限请求；预览 HTML 经过清洗并放入 sandbox iframe。
- `listed:false` 的文章 URL 可访问，但不出现在首页、文章列表、归档、标签、Featured、下一篇、RSS 和 Sitemap。
- 首页内容不依赖 Canvas 或 IntersectionObserver；减少动态偏好停用非必要过渡；Chrome、Firefox、Safari、iOS/Android 微信 WebView 完成 best-effort 检查。

## Production 与线路切换

- production 使用独立 D1、Secrets、GitHub 分支和可选 R2，不复用 staging 数据。
- 若要启用大陆备用线路，先验证 `origin.xingx.cc.cd` 通过 Cloudflare Access Service Auth 保护；`cn` 与 `origin` 的 `/admin/*`、`/api/admin/*` 均拒绝访问。
- Cloudflare Redirect Rule 在 Worker 之前按中国大陆来源保留 path/query 跳转；备用线路故障时可一键关闭，默认不自动恢复。
- 启用分流前完成电信、联通、移动以及海外访问检查；Vercel 原部署至少保留 7 天。
- DNS 变更只添加必要记录，MX、TXT、SPF、DKIM、DMARC 原样保留。
- R2 对象 URL 永久不变；发布历史引用过的对象不自动删除，草稿孤儿至少软删除 30 天，并有独立备份。

## 当前界面回归

- 首页与全部文章页共用 `BlogIndex`，按发布时间倒序；首页只显示最近八篇，草稿与隐藏文章不进入索引。
- 软件列表和详情读取 `src/lib/software.ts`，用途、下载版本、安装前提与公开发行记录一致；主导航只有文章和软件。
- `/about` 和 `/about/` 跳转首页；文章原有 slug 保留，RSS、sitemap 和上下篇导航不引入隐藏文章。
- 1440、768、390、320px 下，浅色和深色均无横向溢出；主要触摸目标至少 44px，移动输入框计算字号至少 16px，页脚避让 Dock。
- 软件截图标签支持点击和方向键，当前面板与选中状态一致。示意图、历史开发图不写成当前设备实测证明。
- 日间/夜间主题切换、刷新后的主题持久化可用。
- 单纯界面改动不得暗改文章事实、素材来源、后台或数据库协议；按本次 diff 核对。
- `npm run verify:ui` 产生 `artifacts/blog-webkit-results.txt` 和截图。它使用 WebKit 与模拟私人 API，不代替 iPhone 真机或各软件的设备测试。
