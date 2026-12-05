import type { ImageMetadata } from 'astro';
import routeLensIcon from '../assets/projects/route-lens-icon.png';
import routeLensShot from '../assets/projects/route-lens-cover.png';
import thoughtNavigatorIcon from '../assets/projects/thought-navigator-icon.png';
import thoughtNavigatorShot from '../assets/projects/thought-navigator-shot.png';

export interface SoftwareDownloadItem { label:string; platform:string; version:string; size:string; format:string; url:string; primary?:boolean; note?:string; }
export interface SoftwareGallerySecondaryItem { src:string; width:number; height:number; alt:string; label?:string; }
export interface SoftwareGalleryItem {
  src:string;
  width:number;
  height:number;
  alt:string;
  kicker?:string;
  title:string;
  caption:string;
  mechanism?:string;
  narrow?:boolean;
  cropMat?:'window'|'dialog';
  secondary?:SoftwareGallerySecondaryItem;
}
export type SoftwareSlug = 'route-lens' | 'thought-navigator';

export interface SoftwareProduct {
  slug:SoftwareSlug; name:string; tagline:string; headline:string; summary:string; category:string;
  listed?:boolean;
  platforms:string[]; platformsLabel:string; statusBadge:string; statusTone:'release'|'source'; latestVersion:string; releaseDate:string;
  availabilitySummary:string; availabilityNotice:string; repoUrl:string; repoVisibility:'public'|'private'; releasesUrl?:string; checksumsUrl?:string;
  articleSlug:string; articleTitle:string; icon:ImageMetadata; screenshot:ImageMetadata; screenshotAlt:string; screenshotCaption:string; secondaryScreenshot?:ImageMetadata;
  heroCropMat?:'window'|'dialog';
  interfaceHeading?:string; galleryKicker?:string; galleryHeading?:string; galleryNotice?:string; gallery?:SoftwareGalleryItem[];
  verifiedAt:string; developmentVersion:string; installedVersion:string; contribution:string; limitations:string[]; sources:Array<{label:string;url:string}>;
  downloads:SoftwareDownloadItem[]; highlights:Array<{title:string;body:string}>;
  scenarios:Array<{scenario:string;pain:string;outcome:string;mechanism:string}>;
  workflow:Array<{step:string;title:string;description:string;detail:string}>;
  specs:Array<{label:string;value:string}>; faq:Array<{question:string;answer:string}>;
}
export const SOFTWARE_PRODUCTS:SoftwareProduct[] = [
  {
    slug:'route-lens',name:'Route Lens',category:'Chrome MV3 扩展 · AI 模型路由观测',listed:true,
    tagline:'挂在 ChatGPT 页面侧边的路由检查器，对照每次请求与响应中报告的模型字段。',
    headline:'请求了什么模型，实际返回了什么路由，当场对照。',
    summary:'Route Lens 是一款面向 ChatGPT Web 端的 Chrome Manifest V3 扩展。它在页面 Main World 拦截会话请求与 SSE 响应流，提取请求参数与服务端响应中的模型与路由字段，在 Shadow DOM 隔离的右侧窄栏与弹窗中实时对照展示，帮助开发者识别模型静默降级、路由转发或字段冲突。',
    platforms:['Chrome / Chromium 114+ (Manifest V3)','ChatGPT Web (chatgpt.com)'],platformsLabel:'Chrome MV3 · Web',
    statusBadge:'v1.3.2 公开发布',statusTone:'release',latestVersion:'v1.3.2',releaseDate:'2026-11-26',
    availabilitySummary:'公开提供 v1.3.2 Chrome MV3 扩展安装包（ZIP）与完整源码归档；包含 6 端零 innerHTML 视觉统一、流式缓冲释放、导出脱敏加固与 7 套共 32 项自动化测试。',
    availabilityNotice:'扩展仅在浏览器本地解析并展示请求与响应中的路由元数据，不上传任何对话内容，也不会修改、伪造或绕过任何服务端鉴权与安全挑战。',
    repoUrl:'https://github.com/xxkingstuggle/route-lens',repoVisibility:'public',
    releasesUrl:'https://github.com/xxkingstuggle/route-lens/releases/tag/v1.3.2',
    checksumsUrl:'https://github.com/xxkingstuggle/route-lens/releases/download/v1.3.2/SHA256SUMS.txt',
    articleSlug:'route-lens-chatgpt-routing-inspector',articleTitle:'Route Lens：查看 ChatGPT 请求和响应中的模型字段',
    icon:routeLensIcon,screenshot:routeLensShot,
    screenshotAlt:'Route Lens 在深色模式下展示右侧窄栏的模型路由对照信息',
    screenshotCaption:'Route Lens v1.3.2 真实运行预览：右侧 Shadow DOM 窄栏实时显示请求模型、响应报告模型、路由状态与时间戳，支持深浅色与几何尺寸自定义。',
    interfaceHeading:'请求与响应字段，同屏透明对照。',
    galleryKicker:'INTERFACE & CONTROLS · 观测栏与双语控制',
    galleryHeading:'不打断对话流，在窄栏与弹窗中掌控全部路由细节。',
    gallery:[
      {
        src:'/media/route-lens/rail-default-light.webp',
        width:1600,
        height:1040,
        alt:'Route Lens 浅色模式右侧窄栏与多字段视图',
        kicker:'01 · LIGHT WORKSPACE & ROUTING VERDICT',
        title:'浅色页面右侧窄栏：发了什么请求、回了什么字段直接摊开比对',
        caption:'把请求体里的 target model 和 SSE 响应流里的 model_slug、server_model 逐项对账，清楚标出「字段一致」「显式路由转换」「服务端字段冲突」或「未报告字段」，没下发的字段绝不瞎猜。',
        mechanism:'Main World Fetch / SSE 钩子 · 四态一致性状态机 · Shadow DOM 样式隔离'
      },
      {
        src:'/media/route-lens/rail-system-dark.webp',
        width:1600,
        height:1040,
        alt:'Route Lens 深色模式右侧窄栏与 SSE 路由字段实时对照',
        kicker:'02 · DARK MODE SSE RAIL',
        title:'深色模式下的悬浮窄栏与流式响应对照',
        caption:'窄栏封在独立 Shadow DOM 里，不跟宿主网页样式打架；跟随页面切到深色后照样能实时看清请求模型、响应模型和路由状态。',
        mechanism:'Main World Fetch / SSE 钩子 · Isolated World 握手闸门 · Shadow DOM 隔离'
      },
      {
        src:'/media/route-lens/popup-zh-light.webp',
        width:360,
        height:740,
        alt:'Route Lens 中文浅色配置弹窗',
        kicker:'03 · BILINGUAL GEOMETRY & THEME POPUP',
        title:'中英双语与深浅色外观控制弹窗',
        caption:'在 360px 扩展弹窗中无级调节页面侧栏的宽度、高度、垂直位置、字号与背景不透明度，支持按需勾选显示字段并一键恢复默认几何外观；内置对称的中英双语字典与深浅色主题。',
        mechanism:'chrome.storage.local 实时同步 · 窄栏几何无级调节 · 中 / EN 双语即时切换',
        narrow:true,
        secondary:{
          src:'/media/route-lens/popup-en-dark.webp',
          width:360,
          height:740,
          alt:'Route Lens 英文深色配置弹窗',
          label:'English · Dark Mode'
        }
      }
    ],
    verifiedAt:'2026-11-26（v1.3.2 32/32 node:test 单测、10 语种对称校验与 6 端无头 Chrome 渲染验收通过并已公开发布）',
    developmentVersion:'v1.3.2（6 端零 innerHTML 统一、流缓冲释放、Abort 证据保留、导出脱敏与双品牌归属）',
    installedVersion:'Chrome MV3 v1.3.2 公开发行版（32/32 单测与 6 端渲染验收全绿）',
    contribution:'我独立完成了 Main World 握手与流解析钩子、模型路由一致性判定状态机、Shadow DOM 窄栏与中英双语 Popup 控制面板的架构、实现与测试。',
    limitations:['当服务端 SSE 响应未携带某项内部路由字段时，严格标记为「未报告/无法确认」，绝不猜测或虚构模型名称。','受 ChatGPT 前端接口结构演进影响，如上游更改 JSON/SSE 字段路径需同步更新解析器。'],
    sources:[
      {label:'v1.3.2 发行页与扩展包',url:'https://github.com/xxkingstuggle/route-lens/releases/tag/v1.3.2'},
      {label:'安装说明',url:'https://github.com/xxkingstuggle/route-lens/releases/download/v1.3.2/INSTALL.md'},
      {label:'GitHub 开源仓库',url:'https://github.com/xxkingstuggle/route-lens'},
      {label:'维护与架构说明',url:'https://github.com/xxkingstuggle/route-lens/blob/main/MAINTENANCE.md'}
    ],
    downloads:[
      {label:'Chrome MV3 扩展安装包',platform:'Chrome / Edge / Brave (MV3)',version:'v1.3.2',size:'164 KB',format:'ZIP',url:'https://github.com/xxkingstuggle/route-lens/releases/download/v1.3.2/route-lens-1.3.2.zip',primary:true,note:'解压后在 chrome://extensions 加载即可使用'},
      {label:'完整源码与测试归档',platform:'Node.js 20+ · Chrome MV3',version:'v1.3.2',size:'1.1 MB',format:'ZIP',url:'https://github.com/xxkingstuggle/route-lens/releases/download/v1.3.2/route-lens-1.3.2-source.zip',note:'含 32 项自动化测试、静态安全门禁与 UI 验证脚本'}
    ],
    highlights:[
      {title:'零残留流式钩子与后台零唤醒',body:'Main World 钩子握手前零采集、隐藏标签页彻底停轮询；SSE 流解析在 finally 中强制释放克隆流缓冲，并在 Abort 中断时保留已到达的路由证据。'},
      {title:'严格的四态路由一致性判定',body:'将请求模型与响应中的多处模型字段逐一比对，精确区分「一致」「显式路由」「服务端字段冲突」与「字段缺失」，导出记录默认自动脱敏。'},
      {title:'6 端零 innerHTML 视觉统一与实时预览',body:'增量更新 Shadow DOM 窄栏与 popup / dashboard / options / appearance / onboarding / announcement 6 个界面全面禁用 innerHTML，外观页支持交互式迷你侧栏实时预览。'},
      {title:'32 项自动化单测与静态安全门禁',body:'7 套零依赖 node:test 套件覆盖流解析、Service Worker 并发与脱敏、侧栏生命周期，check.mjs 强校验零危险 DOM 注入与 10 语种字典完整性。'}
    ],
    scenarios:[
      {scenario:'核查模型是否发生静默回退',pain:'在 Web 端选择了高阶推理模型，但回复质量异常，无法凭肉眼判断后端是否实际路由到了轻量模型。',outcome:'在右侧窄栏直接查看本次请求的 requested model 与响应流实际返回的 model slug。',mechanism:'Main World fetch/SSE 旁路解析 + 字段一致性状态机。'},
      {scenario:'多轮对话路由历史追溯',pain:'同一会话中切换过模型或触发了工具调用，不清楚每一轮分别由哪个子模型响应。',outcome:'按消息轮次记录路由摘要，并在切换会话时自动隔离上下文，不串台。',mechanism:'会话上下文 ID 绑定与清空隔离机制。'},
      {scenario:'窄屏或分屏阅读时不遮挡正文',pain:'传统浮窗容易挡住代码块或输入框。',outcome:'通过 Popup 滑块自由收缩窄栏宽度、高度或折叠非核心字段。',mechanism:'Shadow DOM CSS 变量实时注入与外观独立重置。'}
    ],
    workflow:[
      {step:'01',title:'解压并加载扩展',description:'下载 route-lens-1.3.2.zip 解压，在 chrome://extensions 开启开发者模式加载。',detail:'仅申请 chatgpt.com 最小主机权限与 storage。'},
      {step:'02',title:'发起对话实时观测',description:'打开 ChatGPT 发送消息，右侧窄栏自动显示请求模型与响应流模型字段。',detail:'可在扩展弹窗随时暂停采集或清空当前记录。'},
      {step:'03',title:'按需定制窄栏外观',description:'在 Popup 切换中英语言、深浅色主题、窄栏尺寸与显示字段。',detail:'重置外观不会清除已保存的隐私与捕获开关设置。'}
    ],
    specs:[
      {label:'公开版本',value:'v1.3.2 / 2026-11-26'},
      {label:'扩展规范',value:'Chrome Manifest V3 (Main World + Isolated World)'},
      {label:'UI 隔离与安全',value:'Shadow DOM + 全仓零 innerHTML/eval 静态门禁'},
      {label:'国际化',value:'10 套 _locales 与 6 端 data-i18n 完整校验'},
      {label:'自动化测试',value:'7 套共 32 项 node:test 单测 + check.mjs 静态门禁全绿'},
      {label:'数据边界',value:'100% 本地内存与 chrome.storage.local · 导出默认脱敏'}
    ],
    faq:[
      {question:'Route Lens 会修改发往 ChatGPT 的请求内容吗？',answer:'不会。它只对响应流和请求参数做只读旁路克隆解析，不篡改任何请求体、Header 或鉴权凭据。'},
      {question:'当服务端返回多个模型字段且不一致时怎么显示？',answer:'状态机不会强行猜一个模型，而是明确标记为「字段冲突」并列出各原始字段值供开发者自行核对。'},
      {question:'关闭采集开关后，页面钩子还会在后台运行吗？',answer:'不会。首次握手确认关闭或运行中切换关闭时，钩子会立即停止实时采集与 DOM 兜底扫描。'}
    ]
  },
  {
    slug:'thought-navigator',name:'思路导航 V3',category:'AI Agent Skill · Codex 思考模型路由插件',listed:true,
    tagline:'给 Codex 用的思考辅助插件，先判断问题值不值得上框架，简单事绝不硬套方法论。',
    headline:'主动调用后，模型按问题判断是否需要方法。',
    summary:'思考方法多了，每次提问前自己挑工具也会成为负担。主动调用思路导航后，模型根据问题判断是否需要方法；普通回答足够时可以直接回答。',
    platforms:['Codex CLI / Desktop Plugin','Claude Code / Agent Skills'],platformsLabel:'Codex · Agent Skills',
    statusBadge:'v3.0.1 公开发布',statusTone:'release',latestVersion:'v3.0.1',releaseDate:'2026-11-24',
    availabilitySummary:'公开提供 v3.0.1 Codex 插件安装包（ZIP）与开源仓库，包含 1 个导航入口和 25 个方法入口；其中 1 个方法入口用于兼容旧标识。',
    availabilityNotice:'思考模型不是万能公式。普通回答足够时可以直接回答；信息不足时应先补充证据，不必强行套用框架。',
    repoUrl:'https://github.com/xxkingstuggle/thought-navigator-v3',repoVisibility:'public',
    releasesUrl:'https://github.com/xxkingstuggle/thought-navigator-v3/releases/tag/v3.0.1',
    checksumsUrl:'https://github.com/xxkingstuggle/thought-navigator-v3/releases/download/v3.0.1/SHA256SUMS.txt',
    articleSlug:'thought-navigator-v3',articleTitle:'思路导航 V3：按需选择思考方法',
    icon:thoughtNavigatorIcon,screenshot:thoughtNavigatorShot,
    screenshotAlt:'思路导航 V3 的 Skill 路由架构图',
    screenshotCaption:'思路导航的设计示意：主动调用后，模型可以按问题选择方法，也可以直接回答。',
    interfaceHeading:'选方法的负担，交给路由层。',
    galleryKicker:'ROUTING ARCHITECTURE · 路由机制图解',
    galleryHeading:'从方法过载到按需发现。',
    gallery:[
      {
        src:'/media/thought-navigator-v3/codex-routing-live.webp',
        width:1600,
        height:1040,
        alt:'思路导航在 Codex 中的路由与方法目录示意',
        kicker:'01 · CODEX PLUGIN ROUTING WORKSPACE',
        title:'按需路由与方法目录示意',
        caption:'示意图展示调用导航后选择方法的过程；目录数量和具体路由规则以公开版插件为准。',
        mechanism:'按需查阅能力目录 · 读取适用方法 · 允许直接回答'
      },
      {
        src:'/media/thought-navigator-v3/01-method-overload.svg',
        width:1280,
        height:720,
        alt:'思考方法过载示意图',
        kicker:'02 · COGNITIVE FRICTION',
        title:'消除「先替 AI 选框架」的启动阻力',
        caption:'传统提示词库要求用户在提问前先从几十种思维模型中手工挑一个，把「解决具体问题」变成了「先研究工具分类」。思路导航将选方法的负担下沉到 Skill 路由层。',
        mechanism:'25 个方法入口 · 主动调用导航 · 无需预先选择方法'
      },
      {
        src:'/media/thought-navigator-v3/02-routing-decision.svg',
        width:1280,
        height:720,
        alt:'双路径路由决策示意图',
        kicker:'03 · DUAL-PATH ROUTING & STOP RULES',
        title:'双路径按需发现与防空转停止边界',
        caption:'用户主动调用思路导航后，模型先判断普通回答是否足够；需要方法时再查目录，也可以直接点名具体方法。',
        mechanism:'主动调用 · 按需选择、组合或切换 · 达到目标后停止'
      },
      {
        src:'/media/thought-navigator-v3/03-plugin-structure.svg',
        width:1280,
        height:720,
        alt:'Codex 插件目录结构图',
        kicker:'04 · PROGRESSIVE DISCLOSURE PACKAGING',
        title:'Skill 入口与按需加载',
        caption:'插件包含导航入口、方法入口及所需参考资料。选择方法后读取对应正文，具体加载行为取决于宿主。',
        mechanism:'插件清单 · 能力目录 · 按需读取'
      }
    ],
    verifiedAt:'2026-11-24（v3.0.1 公开版）',
    developmentVersion:'v3.0.1',
    installedVersion:'Codex Plugin v3.0.1 · 1 个导航入口 + 25 个方法入口',
    contribution:'我整理了思考方法的适用边界，设计按需选择与停止条件，并将其打包为 Codex 插件。',
    limitations:['导航入口需要用户主动调用；方法选择依赖模型判断，可能选错或追问过多。','思考框架只能辅助厘清结构与盲区，不能替代真实的业务数据与实验验证。'],
    sources:[
      {label:'v3.0.1 发行页与插件包',url:'https://github.com/xxkingstuggle/thought-navigator-v3/releases/tag/v3.0.1'},
      {label:'GitHub 开源仓库',url:'https://github.com/xxkingstuggle/thought-navigator-v3'}
    ],
    downloads:[
      {label:'Thought Navigator v3.0.1 插件包',platform:'Codex / Agent Skills',version:'v3.0.1',size:'约 194 KiB',format:'ZIP',url:'https://github.com/xxkingstuggle/thought-navigator-v3/releases/download/v3.0.1/thought-navigator-v3.0.1-plugin.zip',primary:true,note:'含导航入口和 25 个方法入口，包括兼容旧标识的转发入口'}
    ],
    highlights:[
      {title:'从「人选工具」转向按需发现',body:'主动调用导航后，模型根据当前问题判断是否需要查阅和使用方法。'},
      {title:'导航入口与方法入口',body:'可以主动调用 thought-navigator，也可以直接点名具体方法；25 个方法入口中包含 1 个兼容转发入口。'},
      {title:'明确何时停止与跳过',body:'普通回答足够时可以不用方法；目标已达到、用户叫停或剩余方法没有实质收益时结束。'},
      {title:'按需读取 Skill',body:'选择方法后读取对应的 SKILL.md 和所需参考资料，不用一次加载全部方法正文。'}
    ],
    scenarios:[
      {scenario:'方案上线前排查隐蔽风险',pain:'团队对新方案盲目乐观，常规检查清单容易漏掉非技术耦合风险。',outcome:'主动调用导航后，可按问题选择「逆向排雷」等方法，梳理可能的失败原因。',mechanism:'判断当前缺口 -> 按需读取方法 -> 输出风险与预案。'},
      {scenario:'两个技术或产品路线争执不下',pain:'各自只挑对方弱点攻击，讨论陷入立场之争。',outcome:'调用「双向钢人（Steelmanning）」，先帮双方各把最强成立条件补齐，再比较核心取舍。',mechanism:'冲突信号识别 -> 加载 steelman/SKILL.md -> 对称强化论证。'},
      {scenario:'目标模糊、不知道从何下手',pain:'想法很多但纠缠在一起，既像资源不够又像方向不对。',outcome:'显式调用「思路导航」，澄清卡点并按需选择方法。',mechanism:'理解问题 -> 按需查阅目录 -> 推进下一步。'}
    ],
    workflow:[
      {step:'01',title:'安装插件',description:'按照仓库说明通过 Codex 插件市场安装。',detail:'是否支持插件取决于当前宿主版本。'},
      {step:'02',title:'主动调用并描述问题',description:'选择 @思路导航或明确要求使用思路导航，再说明当前问题。',detail:'也可以直接点名具体方法。'},
      {step:'03',title:'按需处理并停止',description:'模型可以直接回答，也可以查阅方法后解决当前问题。',detail:'达到目标、用户叫停或没有实质收益时结束。'}
    ],
    specs:[
      {label:'公开版本',value:'v3.0.1 / 2026-11-24'},
      {label:'Skill 数量',value:'1 个导航入口 + 25 个方法入口（含 1 个兼容转发）'},
      {label:'技能结构',value:'SKILL.md 与按需参考资料'},
      {label:'兼容环境',value:'Codex CLI / Desktop · Claude Code · Magpie'},
      {label:'方法来源',value:'详见仓库来源与许可说明'},
      {label:'开源许可',value:'详见仓库 LICENSE 与 NOTICE'}
    ],
    faq:[
      {question:'安装后会不会每次对话都加载所有方法？',answer:'导航入口仅在主动调用时启用；使用方法时按需读取对应正文，具体加载机制取决于宿主。'},
      {question:'为什么不做一个自动连续调用 5 个方法的复杂工作流？',answer:'真实问题不是流水线。强制串联多个思考框架往往只会产出冗长正确的废话；一次选准 1 个最贴切的角度切进去，通常就够了。'},
      {question:'如果我只是想让 AI 改一段 Bug，它会强行先来一段苏格拉底提问吗？',answer:'普通聊天不会自动启用导航；主动调用后，模型仍可以直接处理问题，不必先进入访谈。'}
    ]
  }
];
export const PUBLIC_SOFTWARE_PRODUCTS = SOFTWARE_PRODUCTS.filter((product) => product.listed === true);
export const PUBLIC_WORKBENCH_PROJECTS = [
  {name:'ShopOps Guard',status:'本地评测回放 · 合成案例',summary:'对比售后分流两版的引用、缺证与安全拦截，查看固定集失败原因。',href:'/workbench/ecom-rag-triage/'},
];
export function getSoftwareBySlug(slug:string) { return SOFTWARE_PRODUCTS.find(p=>p.slug===slug); }
export function getSoftwareByArticleSlug(slug:string) { return SOFTWARE_PRODUCTS.find(p=>p.articleSlug===slug); }
