import type { ImageMetadata } from 'astro';
import usblinkmicIcon from '../assets/projects/usblinkmic-icon.png';
import usblinkmicShot from '../assets/projects/usblinkmic-mac.png';
import thoughtNavigatorIcon from '../assets/projects/thought-navigator-icon.png';
import routeLensIcon from '../assets/projects/route-lens-icon.png';
import routeLensShot from '../assets/projects/route-lens-cover.png';
import dimWallpaperIcon from '../assets/projects/dim-wallpaper-icon.png';
import dimWallpaperShot from '../assets/projects/dim-wallpaper-cover.png';
import tintpaneIcon from '../assets/projects/tintpane-icon.png';
import tintpaneShot from '../assets/projects/tintpane-cover.png';
import downloadIcon from '../assets/projects/zjx-download-icon.png';

export interface SoftwareDownloadItem {
	label: string;
	version: string;
	sizeBytes: number;
	url: string;
	note?: string;
}

export interface SoftwareGalleryItem {
	src: string | ImageMetadata;
	width: number;
	height: number;
	alt: string;
	title: string;
	caption: string;
	narrow?: boolean;
}

export interface SoftwareProduct {
	slug: string;
	name: string;
	tagline: string;
	summary: string;
	category: string;
	listed: boolean;
	platformsLabel: string;
	statusBadge: string;
	statusTone: 'release' | 'source';
	latestVersion: string;
	releaseDate: string;
	verifiedAt: string;
	availabilitySummary: string;
	availabilityNotice: string;
	repoUrl: string;
	releasesUrl: string;
	checksumsUrl: string;
	articleSlug: string;
	icon: ImageMetadata;
	screenshot?: ImageMetadata;
	screenshotAlt?: string;
	gallery: SoftwareGalleryItem[];
	downloads: SoftwareDownloadItem[];
	highlights: Array<{ title: string; body: string }>;
	installation: string[];
	specs: Array<{ label: string; value: string }>;
	releaseNotes: string[];
	faq: Array<{ question: string; answer: string }>;
	sources: Array<{ label: string; url: string }>;
}

const github = 'https://github.com/xxkingstuggle';
const usbRelease = `${github}/usblinkmic/releases`;
const navigatorRelease = `${github}/thought-navigator-v3/releases`;
const routeRelease = `${github}/route-lens/releases`;
const dimRelease = `${github}/dim-wallpaper/releases`;
const tintRelease = `${github}/tintpane/releases`;
const downloadRelease = `${github}/zjx-download/releases`;

export const SOFTWARE_PRODUCTS: SoftwareProduct[] = [
	{
		slug: 'usblinkmic',
		name: 'USB LinkMic',
		tagline: '把 Android 手机接到 Mac，当麦克风，也能共享网络。',
		summary: '用数据线把手机和 Mac 连起来，接收手机麦克风的声音，或在两台设备之间共享网络。声音和网络是独立功能，可以只开需要的那一项。',
		category: '音频与网络',
		listed: true,
		platformsLabel: 'macOS · Android',
		statusBadge: '公开下载',
		statusTone: 'release',
		latestVersion: 'v4.0.18',
		releaseDate: '2026-11-26',
		verifiedAt: '2026-12-08',
		availabilitySummary: 'Mac 端为 v4.0.18，配套 Android 包为 v4.0.17，两端使用协议 v4。',
		availabilityNotice: 'Mac 包使用 ad-hoc 签名，未公证。USB 模式需要手机开启 USB 调试并授权；让会议软件接收声音，还需安装 BlackHole 2ch。',
		repoUrl: `${github}/usblinkmic`,
		releasesUrl: `${usbRelease}/tag/v4.0.18`,
		checksumsUrl: `${usbRelease}/download/v4.0.18/SHA256SUMS.txt`,
		articleSlug: 'usblinkmic-v4-evolution',
		icon: usblinkmicIcon,
		screenshot: usblinkmicShot,
		screenshotAlt: 'USB LinkMic 的 Mac 工作区',
		gallery: [
			{
				src: '/media/usblinkmic/workspace-microphone-dark.webp', width: 1600, height: 1028,
				alt: '手机麦克风页面的音量与波形', title: '手机麦克风',
				caption: '查看连接和音量状态。这里沿用开发期间的界面截图，不代表本次重新做过真机验收。',
			},
			{
				src: '/media/usblinkmic/workspace-macInternet-dark.webp', width: 1600, height: 1028,
				alt: 'USB LinkMic 的网络共享页面', title: '网络共享',
				caption: '按需要选择供网方向。手机给 Mac 供网与 Mac 给手机供网走的是不同链路。',
			},
			{
				src: '/media/usblinkmic/workspace-devices-dark.webp', width: 1600, height: 1028,
				alt: 'USB LinkMic 的设备页面', title: '连接设备',
				caption: '查看设备连接与授权状态。连上数据线不等于已经完成调试授权。',
			},
			{
				src: '/media/usblinkmic/workspace-logs-dark.webp', width: 1600, height: 1028,
				alt: 'USB LinkMic 的日志页面', title: '诊断日志',
				caption: '断开、重连或没有声音时，可以先从日志里找对应的时间点。',
			},
		],
		downloads: [
			{ label: 'Mac 安装包 · DMG', version: 'v4.0.18', sizeBytes: 36515082, url: `${usbRelease}/download/v4.0.18/USBLinkMic-4.0.18.dmg` },
			{ label: 'Mac 压缩包 · ZIP', version: 'v4.0.18', sizeBytes: 33104554, url: `${usbRelease}/download/v4.0.18/USBLinkMic-4.0.18-macOS.zip` },
			{ label: 'Android 安装包 · APK', version: 'v4.0.17', sizeBytes: 11515813, url: `${usbRelease}/download/v4.0.18/USBLinkMic-4.0.17.apk`, note: '与 Mac v4.0.18 配套使用' },
		],
		highlights: [
			{ title: '手机麦克风', body: '将 Android 采集的声音送到 Mac，支持 USB 和局域网连接。会议或录音软件通过 BlackHole 接入。' },
			{ title: '两种供网方向', body: '手机可以通过 USB NCM 给 Mac 供网；Mac 也可以借助手机端的 VPN 中继反向供网。' },
			{ title: '连接状态放在一起', body: '麦克风、网络、设备和日志各有页面，不用从一个总开关猜哪一步出了问题。' },
		],
		installation: [
			'下载 Mac 包，核对校验清单后安装。首次打开如被拦截，在系统设置的隐私与安全性中确认来源后允许打开。',
			'安装配套 Android APK，用数据线连接，开启 USB 调试并确认手机上的电脑授权提示。',
			'按需要启用麦克风或网络共享。麦克风用于会议软件时，另外配置 BlackHole 2ch；反向供网需要确认 Android VPN 授权。',
		],
		specs: [
			{ label: 'Mac', value: 'macOS 26+ · Apple Silicon' },
			{ label: 'Android', value: '音频与反向供网要求 Android 8+；USB NCM 自动供网要求 Android 11+ 且 ROM 支持' },
			{ label: '附加组件', value: 'Mac 包内含 ADB、配套 APK 与精简 Java 运行时；BlackHole 需另装' },
		],
		releaseNotes: ['v4.0.18 调整 Mac 端连接池的并发处理、日志和界面，Android 配套包仍为 v4.0.17。'],
		faq: [
			{ question: '这版做过完整真机测试吗？', answer: '没有。11 月 26 日的 VALIDATION 记录明确写明没有连接 Android 真机，T01–T24 不能当作全部通过。发行说明和验收记录中的 Mac 单测数量也不一致，因此这里不拿测试数量作宣传。' },
			{ question: '任意 Android 手机都能给 Mac 供网吗？', answer: '不能保证。USB NCM 取决于 Android 版本、ROM 和设备支持；麦克风、正向供网、反向供网也需要分别检查。' },
		],
		sources: [
			{ label: '安装说明', url: `${github}/usblinkmic/blob/v4.0.18/docs/install.md` },
			{ label: '本版验收记录', url: `${usbRelease}/download/v4.0.18/VALIDATION.md` },
		],
	},
	{
		slug: 'dim-wallpaper',
		name: 'DimWallpaper',
		tagline: '让壁纸和后台窗口暗一点，保留眼前窗口的亮度。',
		summary: '一个 Mac 菜单栏工具。不换壁纸文件，用遮罩调暗桌面；也可以打开专注模式，把前台窗口背后的内容压暗。',
		category: '桌面工具',
		listed: true,
		platformsLabel: 'macOS',
		statusBadge: '公开下载',
		statusTone: 'release',
		latestVersion: 'v2.2.0',
		releaseDate: '2026-11-26',
		verifiedAt: '2026-12-08',
		availabilitySummary: '提供 v2.2.0 Mac ZIP 安装包和 SHA-256 校验清单。',
		availabilityNotice: '安装包采用 ad-hoc 签名。首次打开可能需要在系统设置中允许；多屏、全屏窗口和系统面板的表现仍与具体环境有关。',
		repoUrl: `${github}/dim-wallpaper`,
		releasesUrl: `${dimRelease}/tag/v2.2.0`,
		checksumsUrl: `${dimRelease}/download/v2.2.0/SHA256SUMS.txt`,
		articleSlug: 'dim-wallpaper-macos-desktop-overlay',
		icon: dimWallpaperIcon,
		screenshot: dimWallpaperShot,
		screenshotAlt: 'DimWallpaper 控制面板',
		gallery: [{
			src: dimWallpaperShot, width: dimWallpaperShot.width, height: dimWallpaperShot.height,
			alt: 'DimWallpaper v2.2.0 控制面板的两处视图', title: '调暗与专注设置',
			caption: '历史界面图，展示调暗强度、菜单栏与 Dock 选项及过渡设置，不作为当前设备实测证明。',
		}],
		downloads: [{ label: 'Mac 安装包 · ZIP', version: 'v2.2.0', sizeBytes: 708523, url: `${dimRelease}/download/v2.2.0/DimWallpaper-2.2.0-macOS.zip` }],
		highlights: [
			{ title: '只调暗壁纸', body: '遮罩放在壁纸和桌面图标之间，不改原图，也不调整显示器的硬件亮度。' },
			{ title: '让前台窗口留亮', body: '专注模式单独控制后台压暗程度，菜单栏与 Dock 也有各自的设置。' },
			{ title: '随时暂停', body: '在菜单栏调节强度或暂停，支持跟随系统外观和按应用设置例外。' },
		],
		installation: ['下载 ZIP 并核对校验清单，解压后把 DimWallpaper.app 移入应用程序目录。', '打开菜单栏面板，分别设置壁纸调暗和专注遮罩。需要开机启动时再检查登录项设置。'],
		specs: [{ label: '系统要求', value: 'macOS 13+ · Apple Silicon（公开包为 arm64）' }, { label: '实现', value: 'Swift · AppKit · SwiftUI' }],
		releaseNotes: ['v2.2.0 调整菜单栏遮罩与控制面板，加入可调过渡时长和六种过渡效果。'],
		faq: [{ question: '会把我的壁纸改掉吗？', answer: '不会改写壁纸文件。它通过窗口叠加调暗，退出后遮罩随程序关闭。这里没有把仓库历史测试记录当作所有系统版本的兼容保证。' }],
		sources: [{ label: '使用说明与已知测试范围', url: `${github}/dim-wallpaper/blob/v2.2.0/README.md` }],
	},
	{
		slug: 'zjx-download',
		name: 'zjx-download',
		tagline: 'Mac 下载管理器，带一个接管浏览器下载的伴侣扩展。',
		summary: '集中管理下载队列，支持分段下载、暂停续传和批量添加。需要从浏览器交接任务时，再安装配套的 Chrome 扩展。',
		category: '下载工具',
		listed: true,
		platformsLabel: 'macOS · Chrome',
		statusBadge: '公开下载',
		statusTone: 'release',
		latestVersion: 'v2.0.6',
		releaseDate: '2026-11-26',
		verifiedAt: '2026-12-08',
		availabilitySummary: 'Mac 应用和 Chrome 伴侣扩展分别下载，两者版本均为 v2.0.6。',
		availabilityNotice: 'Mac 包为 Universal 架构、ad-hoc 签名且未公证。涉及登录态的下载可能携带 Cookie，请只使用可信来源的链接和扩展。',
		repoUrl: `${github}/zjx-download`,
		releasesUrl: `${downloadRelease}/tag/v2.0.6`,
		checksumsUrl: `${downloadRelease}/download/v2.0.6/SHA256SUMS.txt`,
		articleSlug: 'zjx-download-native-architecture',
		icon: downloadIcon,
		gallery: [],
		downloads: [
			{ label: 'Mac 应用 · ZIP', version: 'v2.0.6', sizeBytes: 4609060, url: `${downloadRelease}/download/v2.0.6/zjx-download-2.0.6-macOS.zip` },
			{ label: 'Chrome 伴侣扩展 · ZIP', version: 'v2.0.6', sizeBytes: 71471, url: `${downloadRelease}/download/v2.0.6/zjx-download-chrome-extension-2.0.6.zip` },
		],
		highlights: [
			{ title: '队列与续传', body: '管理多个任务，保留下载状态。能否断点继续，也取决于服务器是否支持以及远端文件有没有变化。' },
			{ title: '浏览器交接', body: '伴侣扩展配合 Native Messaging Host 把任务交给本机应用，不要求每次复制链接。' },
			{ title: '处理常见下载差异', body: '支持多条 cURL Cookie 标头、文件名解析，以及 HEAD 被拒绝时改用 GET 探测。' },
		],
		installation: ['下载 Mac 包，解压后将应用移入应用程序目录，并按安装说明处理首次打开的签名提示。', '需要浏览器交接时，解压伴侣扩展，在 Chrome 扩展管理页开启开发者模式，加载包含 manifest.json 的目录。', '在应用设置中核对本机连接与可选 API Key 配置；不要把本机服务暴露到公网。'],
		specs: [{ label: '系统要求', value: 'macOS 26+ · Universal（Apple Silicon / Intel）' }, { label: '浏览器扩展', value: 'Chrome Manifest V3 · 手动加载' }, { label: '上游署名', value: '项目保留 AB Download Manager 的 Apache-2.0 署名，见仓库许可文件' }],
		releaseNotes: ['v2.0.6 更新公开署名和文档，保留 Cookie 标头处理、HEAD 回退、文件名解析与跨会话续传检查。'],
		faq: [{ question: '为什么有些链接不能从暂停处继续？', answer: '服务器需要支持范围请求，续传还要确认文件没换。服务器忽略 Range 或远端内容变化时，不能只看本地进度就拼接文件。' }],
		sources: [{ label: '安装说明', url: `${downloadRelease}/download/v2.0.6/INSTALL.md` }],
	},
	{
		slug: 'tintpane',
		name: 'Tintpane',
		tagline: '给独立网页应用的标题栏配色，别让深色页面顶着一条白边。',
		summary: '一个 Chrome 扩展。为选中的 PWA 网站设置浅色、深色以及窗口失焦时的标题栏颜色，不用修改网站源码。',
		category: '浏览器扩展',
		listed: true,
		platformsLabel: 'Chrome · PWA',
		statusBadge: '公开下载',
		statusTone: 'release',
		latestVersion: 'v2.5.0',
		releaseDate: '2026-11-26',
		verifiedAt: '2026-12-08',
		availabilitySummary: '提供 v2.5.0 扩展 ZIP，通过开发者模式加载，不是商店一键安装包。',
		availabilityNotice: '扩展清单申请了 HTTP/HTTPS 网站访问权限。页面配色按站点启用，普通标签页只做显示模式检查；这不等于扩展没有广泛权限。',
		repoUrl: `${github}/tintpane`,
		releasesUrl: `${tintRelease}/tag/v2.5.0`,
		checksumsUrl: `${tintRelease}/download/v2.5.0/SHA256SUMS.txt`,
		articleSlug: 'tintpane-chromium-pwa-theme-engine',
		icon: tintpaneIcon,
		screenshot: tintpaneShot,
		screenshotAlt: 'Tintpane 标题栏配色示意',
		gallery: [{
			src: tintpaneShot, width: tintpaneShot.width, height: tintpaneShot.height,
			alt: 'Tintpane 的 PWA 配色示意图', title: '标题栏配色',
			caption: '配色示意图，用于解释独立窗口和颜色设置，不是当前版本的完整运行截图。',
		}],
		downloads: [{ label: 'Chrome 扩展 · ZIP', version: 'v2.5.0', sizeBytes: 30802, url: `${tintRelease}/download/v2.5.0/Tintpane-2.5.0.zip` }],
		highlights: [
			{ title: '按网站开启', body: '未配置的网站默认关闭。普通浏览器标签页不会应用 PWA 标题栏配色。' },
			{ title: '区分明暗与焦点', body: '设置浅色、深色，以及活动和非活动窗口的颜色，也可以只用固定颜色。' },
			{ title: '管理子域设置', body: '支持父域设置继承和子域单独覆盖，停用时只恢复仍由扩展持有的修改。' },
		],
		installation: ['下载并解压 ZIP，在 Chrome 扩展管理页开启开发者模式，选择加载已解压的扩展程序。', '把目标网站安装为独立应用，在 Tintpane 面板里启用该网站并设置颜色。普通标签页不是配色预览对象。'],
		specs: [{ label: '适用对象', value: 'Chromium PWA 独立窗口；不同浏览器与系统的标题栏实现可能不同' }, { label: '权限', value: 'storage、tabs、scripting，以及 HTTP/HTTPS 网站访问' }],
		releaseNotes: ['v2.5.0 更新域名匹配、子域继承、焦点同步和 SPA 页面变化处理，并调整设置面板。'],
		faq: [{ question: '为什么装了以后标签页没有变色？', answer: 'Tintpane 面向独立 PWA 窗口，不负责给浏览器标签栏换主题。需要先启用目标网站，再在对应的独立窗口里查看效果。' }],
		sources: [{ label: '设置与权限说明', url: `${github}/tintpane/blob/v2.5.0/README.md` }],
	},
	{
		slug: 'thought-navigator',
		name: '思路导航',
		tagline: '想不清楚时，给对话选一个合适的思考方法。',
		summary: '把问题澄清、方案比较、盲区检查等方法整理成独立 Skill。主动叫它时再介入，也可以直接点名某个方法，不必每次把整套流程跑一遍。',
		category: '思考插件',
		listed: true,
		platformsLabel: 'Codex 插件',
		statusBadge: '历史发行包',
		statusTone: 'release',
		latestVersion: 'v3.0.1',
		releaseDate: '2026-11-24',
		verifiedAt: '2026-12-08',
		availabilitySummary: '公开 Release 为 v3.0.1，包含一个导航入口和 25 个方法入口，其中一个是兼容入口，实际为 24 种方法。',
		availabilityNotice: '这个历史 ZIP 内的插件清单仍写 3.0.0，且捆有思路导航以外的 AGY 插件。安装前检查目录与清单，只选择 thought-navigator，不要整包自动安装。',
		repoUrl: `${github}/thought-navigator-v3`,
		releasesUrl: `${navigatorRelease}/tag/v3.0.1`,
		checksumsUrl: `${navigatorRelease}/download/v3.0.1/SHA256SUMS.txt`,
		articleSlug: 'thought-navigator-v3',
		icon: thoughtNavigatorIcon,
		gallery: [],
		downloads: [{ label: '历史插件包 · ZIP', version: 'v3.0.1', sizeBytes: 199110, url: `${navigatorRelease}/download/v3.0.1/thought-navigator-v3.0.1-plugin.zip`, note: '先阅读上方的包内版本与附带插件说明' }],
		highlights: [
			{ title: '主动唤起', body: '导航规则要求只在主动选择时介入，普通问题不必先做一轮访谈。' },
			{ title: '按需读方法', body: '入口负责选择方法，具体规则分开存放，尽量避免一次读入所有方法正文。' },
			{ title: '可以直接点名', body: '已经知道要比较方案还是检查盲区时，直接用对应方法，不绕导航。' },
		],
		installation: ['确认宿主支持 Codex 插件，先阅读仓库中的安装说明和包内清单。普通聊天界面不能直接当作插件宿主。', '解压后仅安装 thought-navigator 条目，不要把包内其他插件一起安装。当前包名与清单版本不一致，安装后需自行核对。', '在需要梳理问题时主动选择思路导航，或直接调用具体方法。'],
		specs: [{ label: '公开包', value: 'Release / ZIP 名为 3.0.1；包内插件清单为 3.0.0' }, { label: '方法数量', value: '24 种方法 + 1 个旧标识兼容入口' }, { label: '宿主要求', value: '支持 codex plugin 的环境；未承诺所有聊天客户端兼容' }],
		releaseNotes: ['v3.0.1 是目前公开的发行包。这里没有把本地后续修改标成已经公开发布。'],
		faq: [{ question: '装上就能让模型一直按流程做吗？', answer: '不能保证。它是一组文字规则，不是强制执行的程序；选错方法、追问过多或没有及时停下，仍然可能发生。入口描述和方法正文也会占用上下文，并非零消耗。' }],
		sources: [{ label: '插件结构与安装说明', url: `${github}/thought-navigator-v3/blob/v3.0.1/README.md` }],
	},
	{
		slug: 'route-lens',
		name: 'Route Lens',
		tagline: '把聊天请求和响应里的模型字段，放在旁边对照。',
		summary: '一个用于 ChatGPT 网页的 Chrome 扩展。把页面请求的模型字段与服务端返回字段整理到侧栏，不必每次翻开发者工具里的流式响应。',
		category: '浏览器扩展',
		listed: true,
		platformsLabel: 'Chrome',
		statusBadge: '公开下载',
		statusTone: 'release',
		latestVersion: 'v1.3.2',
		releaseDate: '2026-11-26',
		verifiedAt: '2026-12-08',
		availabilitySummary: '提供 v1.3.2 扩展 ZIP，解压后通过 Chrome 开发者模式加载。',
		availabilityNotice: '它只能显示页面可见的请求与响应字段，不能鉴定底层实际执行模型，也不能据此判断回答质量或是否降智。',
		repoUrl: `${github}/route-lens`,
		releasesUrl: `${routeRelease}/tag/v1.3.2`,
		checksumsUrl: `${routeRelease}/download/v1.3.2/SHA256SUMS.txt`,
		articleSlug: 'route-lens-chatgpt-routing-inspector',
		icon: routeLensIcon,
		screenshot: routeLensShot,
		screenshotAlt: 'Route Lens 的路由字段侧栏',
		gallery: [
			{ src: '/media/route-lens/rail-default-light.webp', width: 1600, height: 1040, alt: 'Route Lens 浅色侧栏', title: '字段侧栏', caption: '历史界面预览。字段来自网页可见信息，不是独立的模型身份证明。' },
			{ src: '/media/route-lens/rail-system-dark.webp', width: 1600, height: 1040, alt: 'Route Lens 深色侧栏', title: '深色外观', caption: '同一组路由字段在深色页面中的显示方式。' },
			{ src: '/media/route-lens/popup-zh-light.webp', width: 360, height: 740, alt: 'Route Lens 设置面板', title: '扩展设置', caption: '扩展的显示与记录设置。网页接口变化后，部分信息可能无法继续读取。', narrow: true },
		],
		downloads: [{ label: 'Chrome 扩展 · ZIP', version: 'v1.3.2', sizeBytes: 168105, url: `${routeRelease}/download/v1.3.2/route-lens-1.3.2.zip` }],
		highlights: [
			{ title: '请求与响应并排看', body: '区分请求目标和服务端报告的值，不把选中的模型名称直接当成返回结果。' },
			{ title: '保留未知状态', body: '没有报告就显示未报告。显式路由和字段冲突也分别处理，不凑一个确定答案。' },
			{ title: '留在当前页面', body: '侧栏展示最近记录，方便在排查时对照，不需要一直打开网络面板。' },
		],
		installation: ['下载 ZIP 并核对校验清单，解压到固定目录。', '在 Chrome 扩展管理页开启开发者模式，加载包含 manifest.json 的目录。', '刷新 ChatGPT 网页，在产生新请求后查看侧栏。不要把旧截图或缺失字段当作当前模型的结论。'],
		specs: [{ label: '浏览器要求', value: '扩展清单要求 Chrome 111+；其他 Chromium 浏览器未逐一实测' }, { label: '目标网站', value: 'chatgpt.com、chat.openai.com' }, { label: '兼容限制', value: '依赖网页可见接口和字段，可能随网站更新失效' }],
		releaseNotes: ['v1.3.2 为当前公开版；仓库 README 中仍有旧版本文字，下载以此 Release 的资产为准。'],
		faq: [{ question: '请求和响应都写同一模型，就能证明没有换模型吗？', answer: '不能。字段一致只能说明这两个可见值一致。扩展看不到服务端内部执行过程，也无法证明计算量、模型权重或回答质量。' }],
		sources: [{ label: '安装说明', url: `${routeRelease}/download/v1.3.2/INSTALL.md` }],
	},
];

export const PUBLIC_SOFTWARE_PRODUCTS = SOFTWARE_PRODUCTS.filter((product) => product.listed);

export function getSoftwareBySlug(slug: string) {
	return SOFTWARE_PRODUCTS.find((product) => product.slug === slug);
}

export function getSoftwareByArticleSlug(slug: string) {
	return PUBLIC_SOFTWARE_PRODUCTS.find((product) => product.articleSlug === slug);
}
