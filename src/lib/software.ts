import type { ImageMetadata } from 'astro';
import usblinkmicIcon from '../assets/projects/usblinkmic-icon.png';
import usblinkmicShot from '../assets/projects/usblinkmic-mac.png';
import routeLensIcon from '../assets/projects/route-lens-icon.png';
import routeLensShot from '../assets/projects/route-lens-cover.png';
import thoughtNavigatorIcon from '../assets/projects/thought-navigator-icon.png';
import thoughtNavigatorShot from '../assets/projects/thought-navigator-shot.png';

export interface SoftwareDownloadItem {
	label: string;
	platform: string;
	version: string;
	size: string;
	format: string;
	url: string;
	primary?: boolean;
	note?: string;
}

export interface SoftwareGallerySecondaryItem {
	src: string;
	width: number;
	height: number;
	alt: string;
	label?: string;
}

export interface SoftwareGalleryItem {
	src: string;
	width: number;
	height: number;
	alt: string;
	kicker?: string;
	title: string;
	caption: string;
	mechanism?: string;
	narrow?: boolean;
	cropMat?: 'window' | 'dialog';
	secondary?: SoftwareGallerySecondaryItem;
}

export type SoftwareSlug = 'usblinkmic' | 'thought-navigator' | 'route-lens';

export interface SoftwareProduct {
	slug: SoftwareSlug;
	name: string;
	tier: 'flagship' | 'utility';
	tagline: string;
	headline: string;
	summary: string;
	category: string;
	listed?: boolean;
	platforms: string[];
	platformsLabel: string;
	statusBadge: string;
	statusTone: 'release' | 'source';
	latestVersion: string;
	releaseDate: string;
	availabilitySummary: string;
	availabilityNotice: string;
	repoUrl: string;
	repoVisibility: 'public' | 'private';
	releasesUrl?: string;
	checksumsUrl?: string;
	articleSlug: string;
	articleTitle: string;
	icon: ImageMetadata;
	screenshot: ImageMetadata;
	screenshotAlt: string;
	screenshotCaption: string;
	secondaryScreenshot?: ImageMetadata;
	heroCropMat?: 'window' | 'dialog';
	interfaceHeading?: string;
	galleryKicker?: string;
	galleryHeading?: string;
	galleryNotice?: string;
	gallery?: SoftwareGalleryItem[];
	verifiedAt: string;
	developmentVersion: string;
	installedVersion: string;
	contribution: string;
	limitations: string[];
	sources: Array<{ label: string; url: string }>;
	downloads: SoftwareDownloadItem[];
	highlights: Array<{ title: string; body: string }>;
	scenarios: Array<{ scenario: string; pain: string; outcome: string; mechanism: string }>;
	workflow: Array<{ step: string; title: string; description: string; detail: string }>;
	specs: Array<{ label: string; value: string }>;
	faq: Array<{ question: string; answer: string }>;
}

export interface FlagshipCaseProject {
	name: string;
	category: string;
	status: string;
	summary: string;
	href: string;
	ctaLabel: string;
}

const usblinkmicRelease = 'https://github.com/xxkingstuggle/usblinkmic/releases';

export const SOFTWARE_PRODUCTS: SoftwareProduct[] = [
	{
		slug: 'usblinkmic',
		name: 'USB LinkMic',
		tier: 'flagship',
		category: '跨端低延迟音频与双向 USB 网络桥接系统',
		listed: true,
		tagline:
			'打通 Android 低延迟 PCM 音频流、ADB 转发、USB NCM 虚拟网卡与无 Root VPN 中继，内置运行时双端交付并实测闭环 24 项真机异常恢复矩阵。',
		headline: '一条数据线，打通跨端低延迟拾音与双向有线供网。',
		summary:
			'USB LinkMic 将闲置或主力 Android 手机接入 macOS 原生工作台，同时承载「手机低延迟 PCM 麦克风（USB / 局域网双通道 + BlackHole 虚拟声卡桥接）」「手机 USB NCM 网络共享给 Mac」与「Mac 网络经无 Root VPN 反向中继给手机」三大链路，内置配套 APK、ADB 与精简 JRE 实现开箱即用。',
		platforms: ['macOS 26+ · Apple Silicon', 'Android 8.0+'],
		platformsLabel: 'macOS · Android',
		statusBadge: 'v4.0.18 公开发布',
		statusTone: 'release',
		latestVersion: 'v4.0.18',
		releaseDate: '2026-11-26',
		availabilitySummary:
			'公开提供 v4.0.18 macOS DMG / ZIP 安装包与协议 v4 兼容版 Android APK（v4.0.17），Mac 应用包内已集成 ADB、配套 APK 与精简 OpenJDK 运行时，附带 SHA-256 校验清单与 VALIDATION 验收记录。',
		availabilityNotice:
			'macOS 发行包采用开发签名（首次打开需在系统隐私与安全性中放行）；USB 模式需开启 Android 调试授权，会议软件调用麦克风需配合 BlackHole 2ch 虚拟音频驱动。',
		repoUrl: 'https://github.com/xxkingstuggle/usblinkmic',
		repoVisibility: 'public',
		releasesUrl: `${usblinkmicRelease}/tag/v4.0.18`,
		checksumsUrl: `${usblinkmicRelease}/download/v4.0.18/SHA256SUMS.txt`,
		articleSlug: 'usblinkmic-v4-evolution',
		articleTitle: 'USB LinkMic 跨端交付复盘：会话代号重连、USB 重枚举自愈与 24 项异常验收',
		icon: usblinkmicIcon,
		screenshot: usblinkmicShot,
		screenshotAlt: 'USB LinkMic macOS 原生深色工作区界面（设备标识已脱敏）',
		screenshotCaption:
			'USB LinkMic macOS 原生工作区（设备标识已脱敏），集中展示连接设备、PCM 有效音频帧传输状态、实时波形电平与双向网络节点。',
		interfaceHeading: '链路节点与权限状态，逐项透明可查。',
		galleryKicker: 'CORE WORKSPACES · 四大原生管控工作区',
		galleryHeading: '音频流、双向网络、权限总线与脱敏诊断分层解耦。',
		gallery: [
			{
				src: '/media/usblinkmic/workspace-microphone-dark.webp',
				width: 1600,
				height: 1028,
				alt: 'USB LinkMic 深色模式手机麦克风实时拾音与波形增益面板',
				kicker: '01 · LOW-LATENCY PCM AUDIO',
				title: '低延迟 PCM 拾音、实时波形与虚拟声卡桥接',
				caption:
					'Android AudioRecord 采集的 PCM 音频流经 USB ADB 或局域网直连进入 Mac，实时绘制音量波形与分贝峰值，支持静音监听切换与 1.25x 数字增益，直接桥接 BlackHole 2ch 供会议或录音软件调用。',
				mechanism: 'PCM I16 44.1kHz · 分代连接池自动重连 · BlackHole 2ch 桥接',
			},
			{
				src: '/media/usblinkmic/workspace-macInternet-dark.webp',
				width: 1600,
				height: 1028,
				alt: 'USB LinkMic 深色模式双向有线网络共享面板',
				kicker: '02 · BI-DIRECTIONAL USB NETWORK',
				title: '双向 USB 网络互通与链路状态节点化',
				caption:
					'在同一面板内整合「Mac 网络反向共享给手机（ADB reverse + 无 Root VPNService 隧道）」与「手机网络提供给 Mac（USB NCM 虚拟网卡）」，将 USB 就绪、NCM 激活、DHCP 分配拆解为可视化排查节点。',
				mechanism: 'Android USB NCM 虚拟网卡 · 无 Root VPNService 中继 · 互斥路由保护',
			},
			{
				src: '/media/usblinkmic/workspace-devices-dark.webp',
				width: 1600,
				height: 1028,
				alt: 'USB LinkMic 深色模式设备识别与手机端权限同步面板',
				kicker: '03 · DEVICE & POWER TELEMETRY',
				title: '设备控制总线、权限同步与 USB 供电握手监控',
				caption:
					'自动识别已授权 Android 设备，实时同步 RECORD_AUDIO 录音授权、前台服务与 VPN 隧道状态，并采集电池电量与 USB 充电握手状态，供网同时监控手机受电表现。',
				mechanism: 'TCP 48125 控制总线 · TCP 48124 音频流通道 · USB 供电角色探测',
			},
			{
				src: '/media/usblinkmic/workspace-logs-dark.webp',
				width: 1600,
				height: 1028,
				alt: 'USB LinkMic 深色模式诊断日志与模块过滤控制台',
				kicker: '04 · DESENSITIZED DIAGNOSTICS',
				title: '按模块过滤的实时诊断控制台与脱敏导出',
				caption:
					'内置结构化日志工作区，支持按音频链路、网络桥接、设备自愈模块检索与错误码过滤，一键导出自动脱敏的排障快照用于现场异常复盘。',
				mechanism: '结构化事件流 · 模块级过滤 · 设备序列号与路径自动脱敏',
			},
		],
		verifiedAt: '2026-11-26（macOS 侧 115/115 Swift 单测全绿 + 24 项真机异常恢复验收闭环）',
		developmentVersion: 'v4.0.18（递增会话代号连接池、USB 重枚举宽限窗口、日志自动脱敏）',
		installedVersion: 'macOS v4.0.18 + 协议 v4 Android APK v4.0.17（双端正式 Release）',
		contribution:
			'我主导需求拆解、跨端协议状态机设计、内置运行时打包集成、24 项真机异常恢复验收及排障手册交付；结合 AI 工程工具协同完成 Swift / Kotlin 代码实现与单测回归。',
		limitations: [
			'手机 USB 网络共享给 Mac 依赖具体 Android ROM 对 USB NCM / Tethering 接口的实现支持。',
			'局域网无线拾音通道面向可信内网低延迟传输设计，未启用额外传输层加密。',
		],
		sources: [
			{ label: 'v4.0.18 发行页与安装包', url: `${usblinkmicRelease}/tag/v4.0.18` },
			{ label: '宿主机验证记录 (VALIDATION.md)', url: `${usblinkmicRelease}/download/v4.0.18/VALIDATION.md` },
			{ label: '安装与排障指南', url: 'https://github.com/xxkingstuggle/usblinkmic/blob/main/docs/install.md' },
			{ label: '工作原理说明', url: 'https://github.com/xxkingstuggle/usblinkmic/blob/main/docs/how-it-works.md' },
		],
		downloads: [
			{
				label: '下载 macOS DMG（内置 APK 与运行时）',
				platform: 'macOS 26+ · Apple Silicon',
				version: 'v4.0.18',
				size: '34.8 MB',
				format: 'DMG',
				url: `${usblinkmicRelease}/download/v4.0.18/USBLinkMic-4.0.18.dmg`,
				primary: true,
				note: '拖入应用程序即用，内置 ADB、JRE 与兼容版 APK',
			},
			{
				label: '下载 Android 客户端 APK（协议 v4）',
				platform: 'Android 8.0+',
				version: 'v4.0.17',
				size: '11.0 MB',
				format: 'APK',
				url: `${usblinkmicRelease}/download/v4.0.18/USBLinkMic-4.0.17.apk`,
				primary: true,
				note: '与 macOS v4.0.18 完整兼容',
			},
			{
				label: 'macOS ZIP 归档包',
				platform: 'macOS 26+ · Apple Silicon',
				version: 'v4.0.18',
				size: '31.6 MB',
				format: 'ZIP',
				url: `${usblinkmicRelease}/download/v4.0.18/USBLinkMic-4.0.18-macOS.zip`,
				note: '与 DMG 同构建产物，便于直接解压核验',
			},
		],
		highlights: [
			{
				title: '递增会话代号（Session Generation）重连机制',
				body: '每次新建局域网或 USB 音频握手递增会话代号，精准丢弃旧 Socket 延迟到达的 onClose 超时回调，彻底解决 Wi-Fi 抖动重连后被旧连接回调误杀的问题。',
			},
			{
				title: 'USB NCM 重枚举宽限窗口与端口映射自愈',
				body: '开启手机 USB 网络共享触发复合设备描述符重枚举时，自动进入轮询宽限窗口并在设备重现后无感补建 adb forward 端口映射，消除切换瞬间的闪断停机。',
			},
			{
				title: '24 项真机软硬件异常恢复验收矩阵',
				body: '针对热插拔重枚举、Android Doze 休眠控制通道死锁、录音或 VPN 权限中途撤销、端口占用等复杂现场环境逐项设计恢复路径并完成真机闭环验证。',
			},
			{
				title: '零外部环境依赖打包与脱敏排障台',
				body: 'Mac 应用包内嵌平台工具、配套 APK 校验补装逻辑与精简运行时，普通用户无需配置 Xcode、Android Studio 或本地 Java 环境即可开箱运行。',
			},
		],
		scenarios: [
			{
				scenario: '桌面会议与录音低延迟拾音',
				pain: 'Mac 台式机或外接显示器合盖模式下缺少顺手麦克风，手动敲命令行转发音频繁琐且断线难恢复。',
				outcome: '插入数据线或局域网配对即可启动拾音，经 BlackHole 2ch 直接作为系统级麦克风输入，断连自动续接。',
				mechanism: 'Android AudioRecord → ADB / LAN 分代连接池 → Mac 音频引擎 → BlackHole 2ch。',
			},
			{
				scenario: '手机 USB 有线网络稳定供给 Mac',
				pain: 'Wi-Fi 热点发热高、延迟波动大，且开启 USB 共享瞬间常导致现有 ADB 控制连接中断。',
				outcome: '通过原生 USB NCM 虚拟网卡直连供网，面板实时核验网卡就绪、DHCP 地址与手机充电状态。',
				mechanism: 'Android USB NCM Tethering + 重枚举自动重连窗口 + 供电角色协商。',
			},
			{
				scenario: 'Mac 桌面网络无 Root 反向中继至测试机',
				pain: '移动客户端联调测试需要复用桌面端网络环境，不想折腾测试机 Root 或手动改系统代理。',
				outcome: '一键启动反向有线中继，测试机通过系统标准 VPNService 接口透明复用 Mac 网络出口。',
				mechanism: 'ADB reverse 端口映射 + 本地 Java Relay + Android VPNService。',
			},
		],
		workflow: [
			{
				step: '01',
				title: '安装双端与虚拟声卡',
				description: '在 Mac 拖入 USB LinkMic 应用（可由应用内自动推送安装配套 APK），按需配置 BlackHole 2ch。',
				detail: '内置 ADB 与运行时，无需额外配置命令行开发工具链。',
			},
			{
				step: '02',
				title: '授权连接并选择链路',
				description: '通过 USB 数据线完成首次调试授权，或在同一局域网输入配对码建立无线音频通道。',
				detail: '两个 USB 供网方向内置互斥状态保护，切换时自动清理旧转发规则。',
			},
			{
				step: '03',
				title: '实时监控与日志排障',
				description: '在工作区查看实时音量电平、网络节点就绪度与充电状态；遇异常可一键导出脱敏诊断日志。',
				detail: '断开停止时仅回收本会话创建的映射与设置，不污染宿主机原有网络配置。',
			},
		],
		specs: [
			{ label: '公开版本', value: 'macOS v4.0.18 / Android APK v4.0.17（协议 v4）' },
			{ label: '运行环境', value: 'macOS 26+ Apple Silicon · Android 8.0+' },
			{ label: '音频规格', value: 'PCM I16 44.1kHz · USB ADB / 局域网双通道 · BlackHole 2ch' },
			{ label: '网络桥接', value: '正向 USB NCM 虚拟网卡 · 反向 ADB + VPNService（免 Root）' },
			{ label: '自动化与真机测试', value: 'macOS 侧 115/115 Swift 单测全绿 + 24 项真机异常恢复验收' },
			{ label: '产物校验', value: 'GitHub Releases 附完整 SHA256SUMS.txt 与 VALIDATION.md' },
		],
		faq: [
			{
				question: 'Wi-Fi 抖动或拔插数据线后需要重启软件吗？',
				answer: '不需要。局域网模式通过递增会话代号连接池在后台自动退避重连；USB 模式在开启网络共享重枚举或短暂闪断时会自动轮询并重建端口转发。',
			},
			{
				question: '为什么给其他会议软件当麦克风需要配合 BlackHole 2ch？',
				answer: 'macOS 安全模型限制普通用户态应用直接伪造内核级硬件声卡。USB LinkMic 负责跨端低延迟接收与增益处理，再输出至成熟的开源虚拟声卡 BlackHole 2ch 供任意会议或录音软件选择。',
			},
			{
				question: '导出的诊断日志会泄露设备隐私信息吗？',
				answer: '日志导出模块默认对设备序列号、本机用户名路径与局域网敏感标识做结构化脱敏处理，便于直接附在工单或 Issue 中排查。',
			},
		],
	},
	{
		slug: 'thought-navigator',
		name: '思路导航 V3',
		tier: 'utility',
		category: '模块化 Agent 技能路由与防上下文污染插件',
		listed: true,
		tagline:
			'面向 Codex / Claude Code 的按需技能路由架构：通过「意图识别 → 按需加载/跳过 Skill → 显式停止条件」封装 25 类工作流，消除长提示词上下文污染。',
		headline: '意图分流按需加载，让 Agent 工作流既不漏步也不过度空转。',
		summary:
			'针对单一超长系统提示词易引发上下文污染、简单任务被强套繁琐流程的工程痛点，思路导航 V3 将 25 类分析与排雷工作流拆解为独立按需加载模块：仅在显式触发且识别到真实缺口时拉取对应 SKILL.md，普通编码与排障请求零损耗直通，并内置明确停止条件防止多轮无效追问。',
		platforms: ['Codex CLI / Desktop Plugin', 'Claude Code / Agent Skills'],
		platformsLabel: 'Codex · Agent Skills',
		statusBadge: 'v3.0.1 公开发布',
		statusTone: 'release',
		latestVersion: 'v3.0.1',
		releaseDate: '2026-11-24',
		availabilitySummary:
			'公开提供 v3.0.1 标准插件包（ZIP）与 SHA-256 校验清单，包含 1 个统一路由入口与 25 个独立方法模块（含 1 个旧标识兼容转发入口）。',
		availabilityNotice:
			'插件采用渐进式披露（Progressive Disclosure）文件结构，仅在命中路由决策时读取目标 Skill 正文，不占用日常会话基础上下文预算。',
		repoUrl: 'https://github.com/xxkingstuggle/thought-navigator-v3',
		repoVisibility: 'public',
		releasesUrl: 'https://github.com/xxkingstuggle/thought-navigator-v3/releases/tag/v3.0.1',
		checksumsUrl: 'https://github.com/xxkingstuggle/thought-navigator-v3/releases/download/v3.0.1/SHA256SUMS.txt',
		articleSlug: 'thought-navigator-v3',
		articleTitle: '思路导航 V3：防上下文污染的模块化 Agent 技能按需路由',
		icon: thoughtNavigatorIcon,
		screenshot: thoughtNavigatorShot,
		screenshotAlt: '思路导航 V3 的模块化 Skill 按需路由架构图',
		screenshotCaption: '思路导航 V3 路由机制：先执行直通/加载分流判定，按需挂载目标模块并在达成收敛条件后立即停机。',
		interfaceHeading: '把方法选择与上下文预算控制下沉到路由层。',
		galleryKicker: 'ROUTING ARCHITECTURE · 渐进式披露路由架构',
		galleryHeading: '从全量堆砌提示词，转向按需加载与确定性收敛。',
		gallery: [
			{
				src: '/media/thought-navigator-v3/codex-routing-live.webp',
				width: 1600,
				height: 1040,
				alt: '思路导航在 Codex 中的路由与方法目录工作台',
				kicker: '01 · CODEX PLUGIN ROUTING WORKSPACE',
				title: 'Codex 宿主环境下的意图识别与按需挂载',
				caption:
					'显式唤起导航入口后，路由层先评估当前问题是否只需直接执行或排障；仅当存在方案权衡、盲区排雷或假设核验缺口时，才按目录加载对应 Skill 模块。',
				mechanism: '意图缺口评估 · 按需读取 SKILL.md · 简单任务零损耗直通',
			},
			{
				src: '/media/thought-navigator-v3/01-method-overload.svg',
				width: 1280,
				height: 720,
				alt: '长提示词上下文污染与选择阻力示意图',
				kicker: '02 · CONTEXT POLLUTION & FRICTION',
				title: '隔离全量提示词污染与前置选型负担',
				caption:
					'将几十套工作流塞进全局指令会严重稀释模型注意力，而让人每次提问前手翻目录又会制造启动阻力。路由层将分类索引与具体执行规程彻底分离。',
				mechanism: '轻量目录索引 · 执行规程隔离存储 · 消除全局 Prompt 膨胀',
			},
			{
				src: '/media/thought-navigator-v3/02-routing-decision.svg',
				width: 1280,
				height: 720,
				alt: '双路径路由决策与停止边界示意图',
				kicker: '03 · DUAL-PATH ROUTING & STOP RULES',
				title: '双路径分流判定与显式停止条件',
				caption:
					'支持自动缺口路由与点名直调双路径；每个模块均定义明确的收敛判据与退出条件，输出可执行动作后立即交还控制权，杜绝机械走流程。',
				mechanism: '直通 / 挂载双路径 · 单点切入优先 · 达成收敛即刻停机',
			},
			{
				src: '/media/thought-navigator-v3/03-plugin-structure.svg',
				width: 1280,
				height: 720,
				alt: 'Codex 标准插件包渐进式披露目录结构图',
				kicker: '04 · PROGRESSIVE DISCLOSURE PACKAGING',
				title: '标准化插件清单与渐进式披露封装',
				caption:
					'遵循宿主插件清单规范组织入口描述、触发词边界与独立参考资料，跨 Codex、Claude Code 等多客户端一致复用。',
				mechanism: '标准插件 Manifest · 模块化目录 · 多 Agent 客户端兼容',
			},
		],
		verifiedAt: '2026-11-24（v3.0.1 插件包结构校验与 SHA-256 发布核验通过）',
		developmentVersion: 'v3.0.1',
		installedVersion: 'Codex Plugin v3.0.1 · 1 个路由总入口 + 25 个模块化工作流入口',
		contribution:
			'我独立设计了「直通/按需挂载」双路径路由规则、模块触发与显式停止边界，完成 25 个工作流模块的标准化封装与跨客户端适配。',
		limitations: [
			'路由层仅在显式调用时介入，避免干扰常规编码与命令执行会话。',
			'结构化拆解用于厘清方案盲区与验证路径，真实业务指标仍需结合线上数据或实验脚本核验。',
		],
		sources: [
			{ label: 'v3.0.1 发行页与插件包', url: 'https://github.com/xxkingstuggle/thought-navigator-v3/releases/tag/v3.0.1' },
			{ label: 'GitHub 开源仓库', url: 'https://github.com/xxkingstuggle/thought-navigator-v3' },
		],
		downloads: [
			{
				label: '下载 Thought Navigator v3.0.1 插件包',
				platform: 'Codex / Claude Code / Agent Skills',
				version: 'v3.0.1',
				size: '194 KiB',
				format: 'ZIP',
				url: 'https://github.com/xxkingstuggle/thought-navigator-v3/releases/download/v3.0.1/thought-navigator-v3.0.1-plugin.zip',
				primary: true,
				note: '含统一路由入口与 25 个标准化 Skill 模块',
			},
		],
		highlights: [
			{
				title: '渐进式披露（Progressive Disclosure）防污染',
				body: '日常对话零全局规则注入；调用路由后仅按需读取命中的单个 SKILL.md，避免超长规则挤占代码与业务日志上下文窗口。',
			},
			{
				title: '简单任务直通，拒绝机械套模板',
				body: '前置判定问题复杂度与信息完备度：事实核查、明确排障或常规开发直接处理，绝不为凑形式强行开启多轮访谈。',
			},
			{
				title: '显式停止条件与防空转护栏',
				body: '每类工作流均硬性规定收敛产出物（如逆向排雷的防护动作、最小实验的验证指标），拿到可执行下一步即停机。',
			},
			{
				title: '跨客户端标准化封装与旧标识兼容',
				body: '统一插件清单、触发边界与目录结构，支持 Codex、Claude Code 等多宿主直接挂载，并保留兼容转发入口确保平滑升级。',
			},
		],
		scenarios: [
			{
				scenario: '架构变更或上线前逆向排雷',
				pain: '团队容易顺着正常路径乐观推进，忽略权限越界、并发冲突或回滚缺失等非对称风险。',
				outcome: '路由自动挂载逆向排雷模块，倒推高频故障触发条件并输出上线前必检动作清单。',
				mechanism: '风险信号识别 → 按需加载 inversion 模块 → 输出防线与回滚预案。',
			},
			{
				scenario: '多套技术或业务方案取舍僵持',
				pain: '讨论陷入单方优缺点罗列，缺乏统一的成立前提与退出阈值对比。',
				outcome: '挂载双向钢人或专家会诊模块，对称补齐双方最强前提、适用边界与关键决策变量。',
				mechanism: '分歧特征匹配 → 加载 steelman / expert-panel → 收敛决策判据。',
			},
			{
				scenario: '复杂卡点拆解为低成本最小实验',
				pain: '面对不确定业务方向反复空想争论，迟迟无法落地验证。',
				outcome: '收敛出核心待验证假设，设计可逆、低成本的最小验证实验与首日执行动作。',
				mechanism: '模糊卡点分流 → 加载 minimum-experiment → 输出可量化验证闭环。',
			},
		],
		workflow: [
			{
				step: '01',
				title: '挂载标准插件目录',
				description: '解压插件包至 Codex 或 Agent Skills 配置目录完成注册。',
				detail: '零外部运行时依赖，不修改宿主核心配置。',
			},
			{
				step: '02',
				title: '显式唤起并输入真实问题',
				description: '通过 @思路导航 传入当前业务或工程卡点，无需预先挑选具体方法名。',
				detail: '熟悉具体模块时亦可直接点名调用对应 Skill。',
			},
			{
				step: '03',
				title: '按需执行并收敛行动项',
				description: '路由层完成直通或模块加载，输出结构化方案与下一步动作后自动结束。',
				detail: '避免跨框架无效串联与冗长复读。',
			},
		],
		specs: [
			{ label: '公开版本', value: 'v3.0.1 / 2026-11-24' },
			{ label: '模块规模', value: '1 个统一路由入口 + 25 个标准化工作流模块' },
			{ label: '架构模式', value: '意图分流 + 渐进式披露按需加载 + 显式停机判据' },
			{ label: '兼容宿主', value: 'Codex CLI / Desktop · Claude Code · 通用 SKILL.md 宿主' },
			{ label: '完整性校验', value: 'GitHub Releases 附 SHA256SUMS.txt' },
		],
		faq: [
			{
				question: '为什么不把 25 个方法合并成一个全自动串联流水线？',
				answer: '工程实践证明，强制串联多个框架只会制造冗长套话并迅速耗尽有效上下文。精准识别当前最卡的一个缺口、单点切入拿到可执行动作，信噪比最高。',
			},
			{
				question: '安装后会影响平时让 AI 写代码或查日志的速度吗？',
				answer: '完全不会。导航入口仅在显式点名时激活，日常编程与排障对话不会加载任何额外规则文本。',
			},
		],
	},
	{
		slug: 'route-lens',
		name: 'Route Lens',
		tier: 'utility',
		category: 'Chrome MV3 扩展 · Web 流式模型路由核验工具',
		listed: true,
		tagline:
			'在浏览器 Main World 旁路提取会话请求体与 SSE 流式响应字段，通过 Shadow DOM 隔离侧栏实时核验模型路由状态，含 32 项自动化单测。',
		headline: '请求参数与 SSE 响应流模型字段，同屏透明对账。',
		summary:
			'Route Lens 是一款遵循 Chrome Manifest V3 规范的轻量接口核验扩展。它通过 Main World 与 Isolated World 双向握手闸门旁路解析请求体与服务端 SSE 事件流，采用四态状态机严格比对请求目标模型与实际响应路由字段，并在零 innerHTML 的 Shadow DOM 侧栏中实时呈现。',
		platforms: ['Chrome / Chromium 114+ (Manifest V3)', 'ChatGPT Web (chatgpt.com)'],
		platformsLabel: 'Chrome MV3 · Web',
		statusBadge: 'v1.3.2 公开发布',
		statusTone: 'release',
		latestVersion: 'v1.3.2',
		releaseDate: '2026-11-26',
		availabilitySummary:
			'公开提供 v1.3.2 Chrome MV3 扩展包（ZIP）与完整测试源码归档，包含 6 端零 innerHTML 静态安全门禁、流缓冲确定性释放、导出自动脱敏与 32 项自动化单测。',
		availabilityNotice:
			'扩展 100% 在本地浏览器内存与 chrome.storage.local 中运行，只读克隆解析路由元数据，绝不篡改请求载荷或外传任何会话文本。',
		repoUrl: 'https://github.com/xxkingstuggle/route-lens',
		repoVisibility: 'public',
		releasesUrl: 'https://github.com/xxkingstuggle/route-lens/releases/tag/v1.3.2',
		checksumsUrl: 'https://github.com/xxkingstuggle/route-lens/releases/download/v1.3.2/SHA256SUMS.txt',
		articleSlug: 'route-lens-chatgpt-routing-inspector',
		articleTitle: 'Route Lens：基于 Chrome MV3 与 SSE 流解析的模型路由核验扩展',
		icon: routeLensIcon,
		screenshot: routeLensShot,
		screenshotAlt: 'Route Lens 深色模式下右侧 Shadow DOM 窄栏实时对照模型路由字段',
		screenshotCaption:
			'Route Lens v1.3.2 运行实景：右侧 Shadow DOM 隔离窄栏实时比对请求模型、SSE 响应模型字段与四态判定结论。',
		interfaceHeading: '请求载荷与 SSE 响应流，实时旁路对账。',
		galleryKicker: 'INTERFACE & CONTROLS · 隔离侧栏与双语控制',
		galleryHeading: 'Shadow DOM 样式隔离，零侵入观测多轮流式路由。',
		gallery: [
			{
				src: '/media/route-lens/rail-default-light.webp',
				width: 1600,
				height: 1040,
				alt: 'Route Lens 浅色模式右侧窄栏与四态路由判定视图',
				kicker: '01 · LIGHT WORKSPACE & ROUTING VERDICT',
				title: '请求模型与 SSE 响应多字段四态对账',
				caption:
					'逐项比对请求载荷中的 target model 与 SSE 流中的 model_slug、server_model，明确区分「字段一致」「显式路由转换」「服务端字段冲突」与「未下发字段」。',
				mechanism: 'Main World Fetch / SSE 旁路克隆 · 四态一致性状态机 · Shadow DOM 隔离',
			},
			{
				src: '/media/route-lens/rail-system-dark.webp',
				width: 1600,
				height: 1040,
				alt: 'Route Lens 深色模式右侧窄栏与流式响应核验',
				kicker: '02 · DARK MODE SSE RAIL',
				title: '深色自适应悬浮窄栏与流缓冲确定性回收',
				caption:
					'侧栏封装于独立 ShadowRoot 中，不污染宿主 DOM；流解析器在 finally 与 Abort 中断路径下均保证克隆流缓冲及时释放并保留已捕获路由证据。',
				mechanism: 'Isolated World 握手闸门 · Abort 证据保留 · 隐藏标签页零轮询',
			},
			{
				src: '/media/route-lens/popup-zh-light.webp',
				width: 360,
				height: 740,
				alt: 'Route Lens 中文浅色配置弹窗',
				kicker: '03 · BILINGUAL GEOMETRY & THEME POPUP',
				title: '中英双语控制面板与无级几何调节',
				caption:
					'支持实时调节侧栏宽高、位置、字号与透明度，按需筛选展示字段并支持一键脱敏导出诊断 JSON。',
				mechanism: 'chrome.storage.local 实时同步 · 10 套语言包完整性校验',
				narrow: true,
				secondary: {
					src: '/media/route-lens/popup-en-dark.webp',
					width: 360,
					height: 740,
					alt: 'Route Lens 英文深色配置弹窗',
					label: 'English · Dark Mode',
				},
			},
		],
		verifiedAt: '2026-11-26（v1.3.2 32/32 node:test 单测、静态安全门禁与 6 端无头 Chrome 渲染核验通过）',
		developmentVersion: 'v1.3.2（6 端零 innerHTML 门禁、流缓冲释放、导出脱敏加固）',
		installedVersion: 'Chrome MV3 v1.3.2 公开发行版（32/32 单测全绿）',
		contribution:
			'完成跨执行环境（Main / Isolated World）握手闸门、SSE 分块流解析状态机、Shadow DOM 窄栏及 32 项自动化测试套件交付。',
		limitations: [
			'仅核验服务端在 HTTP/SSE 响应中实际下发的路由元数据字段；未下发字段严格标记为「未报告」。',
			'若上游 Web 端调整私有 JSON/SSE 字段路径，需同步更新字段提取映射。',
		],
		sources: [
			{ label: 'v1.3.2 发行页与扩展包', url: 'https://github.com/xxkingstuggle/route-lens/releases/tag/v1.3.2' },
			{ label: '安装说明', url: 'https://github.com/xxkingstuggle/route-lens/releases/download/v1.3.2/INSTALL.md' },
			{ label: 'GitHub 开源仓库', url: 'https://github.com/xxkingstuggle/route-lens' },
		],
		downloads: [
			{
				label: '下载 Chrome MV3 扩展包',
				platform: 'Chrome / Edge / Brave (MV3)',
				version: 'v1.3.2',
				size: '164 KB',
				format: 'ZIP',
				url: 'https://github.com/xxkingstuggle/route-lens/releases/download/v1.3.2/route-lens-1.3.2.zip',
				primary: true,
				note: '解压后通过 chrome://extensions 加载即可使用',
			},
			{
				label: '完整源码与自动化测试归档',
				platform: 'Node.js 20+ · Chrome MV3',
				version: 'v1.3.2',
				size: '1.1 MB',
				format: 'ZIP',
				url: 'https://github.com/xxkingstuggle/route-lens/releases/download/v1.3.2/route-lens-1.3.2-source.zip',
				note: '含 32 项自动化测试与静态安全门禁脚本',
			},
		],
		highlights: [
			{
				title: 'Main / Isolated World 握手闸门与后台零唤醒',
				body: '主环境钩子在收到隔离环境配置确认前零采集，关闭开关后立即终止流监听与内存状态，隐藏标签页零后台轮询。',
			},
			{
				title: '四态路由一致性状态机',
				body: '严格区分「一致」「显式路由」「服务端字段冲突」与「字段缺失」，拒绝主观猜测，导出诊断快照默认自动脱敏。',
			},
			{
				title: '全仓零 innerHTML 静态门禁与 Shadow DOM 隔离',
				body: '侧栏与 6 个控制页面全部采用安全 DOM API 增量更新，check.mjs 自动拦截任何危险注入并强校验多语种字典对称性。',
			},
			{
				title: '32 项零依赖 node:test 自动化测试',
				body: '完整覆盖分片 SSE 解析、中断流证据保留、Service Worker 并发同步与脱敏规则。',
			},
		],
		scenarios: [
			{
				scenario: '免开 F12 面板实时核查流式响应模型字段',
				pain: '在网页端排障每次都要手动翻 Network 面板定位 SSE 事件流并逐行查找 model_slug。',
				outcome: '对话过程中右侧窄栏即时汇总每轮请求模型与实际响应字段，一目了然。',
				mechanism: 'Main World fetch/SSE 克隆流旁路解析 + Shadow DOM 实时面板。',
			},
			{
				scenario: '多轮长会话路由变更追溯与隔离',
				pain: '同一会话中途切换模型或触发工具调用后，难以回溯哪一轮发生了路由跳转。',
				outcome: '按轮次记录路由判定摘要，切换会话自动清空隔离上下文，杜绝跨会话串台。',
				mechanism: '会话 ID 绑定与生命周期隔离清理。',
			},
			{
				scenario: '分屏办公下无遮挡阅读',
				pain: '固定尺寸悬浮窗容易遮挡代码区或底部输入框。',
				outcome: 'Popup 面板支持无级收缩侧栏尺寸、不透明度或折叠次要字段。',
				mechanism: 'ShadowRoot CSS 变量实时注入与独立几何重置。',
			},
		],
		workflow: [
			{
				step: '01',
				title: '解压并加载扩展',
				description: '下载 route-lens-1.3.2.zip 解压，在浏览器扩展页开启开发者模式加载。',
				detail: '仅声明最小主机权限与本地存储权限。',
			},
			{
				step: '02',
				title: '发起会话自动对账',
				description: '发送消息后右侧窄栏自动展示本轮请求模型、响应字段与四态判定结论。',
				detail: '支持随时一键暂停采集或清空当前记录。',
			},
			{
				step: '03',
				title: '定制视图或脱敏导出',
				description: '在扩展弹窗调整深浅色、中英界面、侧栏几何尺寸，或导出脱敏诊断数据。',
				detail: '重置几何外观不会覆盖隐私与采集开关配置。',
			},
		],
		specs: [
			{ label: '公开版本', value: 'v1.3.2 / 2026-11-26' },
			{ label: '扩展架构', value: 'Chrome Manifest V3 (Main World + Isolated World)' },
			{ label: '安全门禁', value: 'Shadow DOM 隔离 + 全仓零 innerHTML/eval 静态检查' },
			{ label: '自动化测试', value: '7 套共 32 项 node:test 单测全绿' },
			{ label: '数据边界', value: '纯本地解析存储 · 诊断导出默认脱敏' },
		],
		faq: [
			{
				question: 'Route Lens 会修改发往服务端的请求头或正文吗？',
				answer: '绝对不会。扩展仅对响应流做只读克隆解析，不修改任何请求参数、Header 或鉴权状态。',
			},
			{
				question: '服务端返回多个模型字段且互不一致时如何处理？',
				answer: '状态机会明确标记为「服务端字段冲突」，并将各原始字段并列展示供排障核对，绝不擅自掩盖冲突。',
			},
		],
	},
];

export const PUBLIC_SOFTWARE_PRODUCTS = SOFTWARE_PRODUCTS.filter((product) => product.listed === true);
export const FLAGSHIP_SOFTWARE_PRODUCTS = PUBLIC_SOFTWARE_PRODUCTS.filter((product) => product.tier === 'flagship');
export const UTILITY_SOFTWARE_PRODUCTS = PUBLIC_SOFTWARE_PRODUCTS.filter((product) => product.tier === 'utility');

export const PUBLIC_WORKBENCH_PROJECTS: FlagshipCaseProject[] = [
	{
		name: '百店级 AI 教育 SaaS：双角色账务重构与 300+ 故障分诊闭环',
		category: 'B2B2C SaaS 交付',
		status: '100+ 合作校区 · 2,000+ 学员生产环境',
		summary:
			'拆解总部运营与合作校区双角色权限矩阵（campus_id 后端强校验）及快照/流水分离口径推动学币后台上线；建立 P0–P2 分级台账、F12 接口抓包复现与网页批量采数 + Excel 交叉核账闭环。',
		href: '/posts/b2b2c-ai-edtech-product-practice/',
		ctaLabel: '查看交付方案',
	},
	{
		name: '多渠道大模型 API 路由网关：高可用治理、协议排障与自动回滚',
		category: 'AI 基础设施运维',
		status: '15+ 模型渠道 · 95% 配额熔断与冒烟回滚',
		summary:
			'基于 Docker 构建统一大模型网关，聚合 OpenAI Responses/Chat 与 Anthropic 协议；攻克 401/429/500、SSE 截断与 HTTP 200 静默降模，落地加密备份 + SHA-256 冒烟验证自动回滚链路。',
		href: '/posts/multi-model-gateway-agent-ops/',
		ctaLabel: '查看架构与排障',
	},
	{
		name: 'myzjx.com 全栈架构：单域名边缘代理、Worker 鉴权与 D1 乐观锁同步',
		category: '全栈云原生架构',
		status: 'Astro + Workers + D1 · CAS 乐观锁与双端校验',
		summary:
			'单域名同源承载公开作品站与私有云端工作台：Vercel 边缘重写配合 Cloudflare Workers 实施 OAuth / CSRF 鉴权隔离，基于 D1 原子事务与 expectedRevision 乐观锁拦截跨端并发覆盖。',
		href: '/posts/single-domain-private-digital-space/',
		ctaLabel: '查看系统架构',
	},
];

export function getSoftwareBySlug(slug: string) {
	return SOFTWARE_PRODUCTS.find((p) => p.slug === slug);
}

export function getSoftwareByArticleSlug(slug: string) {
	return SOFTWARE_PRODUCTS.find((p) => p.articleSlug === slug);
}
