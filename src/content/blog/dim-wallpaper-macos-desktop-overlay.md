---
title: 嫌深色模式下亮色壁纸太晃眼，我用 200 行 Swift 在壁纸和桌面图标之间塞了一层黑纱
pubDate: 2026-11-11
updatedDate: 2026-11-26
description: 晚上切进深色模式后亮色壁纸和后台亮窗口太刺眼。我用 Swift 和 CoreGraphics 窗口层级写了 DimWallpaper，把黑纱垫在壁纸、后台窗口和顶部菜单栏正下方，文字图标照常清亮。
kicker: MACOS APPKIT · COREGRAPHICS WINDOW LEVEL
kind: project
presentation: article
listed: false
tags:
  - macOS
  - Swift
  - AppKit
  - CoreGraphics
  - 开源软件
cover: ../../assets/projects/dim-wallpaper-cover.png
---

我平时特别喜欢拿明亮的风景照或者浅色插画当 Mac 的桌面壁纸。

大白天阳光好的时候，看着确实心情舒畅。但一到晚上，系统自动切进深色模式，麻烦就来了。只要我切回桌面找个文件，或者余光扫到旁边空着的副屏，那张大亮色的壁纸就像一盏聚光灯一样直晃眼睛。

我去网上找了一圈现成的方案，看来看去无非就两种路子。

一种是让你自己去找日夜两张图，打包成 macOS 的 HEIC 动态壁纸；另一种是装个软件，把你原来的壁纸图片直接涂暗、另存为一张新图片，再去暴力修改系统的壁纸路径。

说真的，这两种路子我都觉得特别别扭。遇到我喜欢的单张插画或者第三方视频动态壁纸，哪来的夜间版配对图？而去改写原图再覆盖系统壁纸的做法就更蠢了，我只是想随手把亮度调暗一点点，难道每次拖动滑块都要重新生成一张几 MB 的图片再去换一次壁纸吗？

我就想，明明只要在壁纸上面盖一层半透明的黑色薄纱就能解决的事，干嘛要搞得那么重？

于是我打开编辑器，最早用大约 200 行 Swift 和 AppKit 代码写了个叫 [**DimWallpaper**](/software/dim-wallpaper/) 的菜单栏小工具。第一版编译出来整个二进制可执行文件只有 68 KB，安静地待在屏幕右上角。

<figure class="case-study-figure">
  <img src="/media/dim-wallpaper/menubar-overlay-split.webp" alt="DimWallpaper v1.0.0 深色模式下的 macOS 菜单栏状态面板与 40% 壁纸调暗效果" width="1600" height="1000" loading="lazy" decoding="async" />
  <figcaption>图 1 · DimWallpaper v1.0.0 深色模式运行界面：菜单栏下拉面板调节 40% 调暗强度，底层壁纸被柔和压暗，而桌面 Finder 文件夹图标与文字依然保持 100% 原始亮度。</figcaption>
</figure>

听起来就是在屏幕上盖一个全屏的黑色半透明窗口对吧？

但如果真的只是随便新建一个普通的全屏黑窗口，放上去的那一刻你就会发现不对劲，它把桌面上摆放的文件夹图标和底下的白色文件名也一起给蒙灰了，整块屏幕看着就像脏了一层煤灰。

那怎么才能只压暗壁纸，却让桌面上的文件夹图标保持原本清清楚楚的亮度呢？

秘诀全藏在 macOS 底层的 CoreGraphics 窗口层级（`CGWindowLevel`）定义里。

很多人不知道，在 macOS 的图形合成器里，「桌面壁纸背景」和「Finder 桌面文件图标」根本不是画在同一层上的。我当时去翻了 CoreGraphics 的窗口层级定义，发现最底下画系统壁纸或第三方动态壁纸的那一层叫 `.desktopWindow`，上面摆桌面文件夹和白色文字标签的那一层叫 `.desktopIconWindow`，再往上才是平时打开各类软件的 `.normalWindow` 普通窗口层。

妙就妙在这儿，壁纸层和桌面图标层之间，刚好留着可以插队的位置。

<figure class="case-study-figure">
  <img src="/media/dim-wallpaper/menubar-light-mode.webp" alt="DimWallpaper v1.0.0 浅色模式下的 macOS 菜单栏控制面板与全天候手动调暗视图" width="1600" height="1000" loading="lazy" decoding="async" />
  <figcaption>图 2 · DimWallpaper v1.0.0 浅色外观运行界面：关闭「仅在深色模式下生效」后，可在日间浅色模式下按需柔和调暗高对比壁纸。</figcaption>
</figure>

我只需要在代码里把遮罩窗口的 `level` 精确设成壁纸层加 1。

```swift
let levelRaw = Int(CGWindowLevelForKey(.desktopWindow)) + 1
window.level = NSWindow.Level(rawValue: levelRaw)
```

就这么短短两行代码跑起来之后，画面一下子就通透了。底下的刺眼壁纸顺从地暗了下去，而压在它上面的桌面文件夹图标、白色的文字标签，还有平时打开的各种应用窗口，依然保持着百分百的原生亮度，一丝发灰的感觉都没有。

当然，光卡对图层位置还不够。如果这层看不见的窗户会挡住你的鼠标点击，或者在你按快捷键切窗口的时候跑出来捣乱，那还是没法用。

所以我在 `Sources/main.swift` 的 `OverlayWindow` 里把它的存在感彻底抹掉了。先把 `ignoresMouseEvents` 设为 `true`，让系统在分发鼠标事件时直接穿透这层遮罩，你在桌面上拉框选文件、双击打开文件夹或者右键调出 Finder 菜单，手感跟没装这个工具一模一样。接着把 `canBecomeKey` 和 `canBecomeMain` 全关掉，保证它永远不会抢走当前活动软件的键盘输入焦点。

最后再给它的 `collectionBehavior` 配上 `[.canJoinAllSpaces, .stationary, .ignoresCycle, .fullScreenAuxiliary]` 这组标记。这样不管你划到哪个虚拟桌面（Spaces），不管你用触控板四指推开窗口显示桌面，还是唤出调度中心（Mission Control），这层遮罩都会像钉在壁纸上一样稳稳当当，而且绝对不会出现在 `Cmd + ~` 的窗口切换列表里烦你。

在日常使用体验上，我默认给它打开了「跟随深色模式」。`AppController` 会通过 KVO 盯着系统的 `NSApp.effectiveAppearance`。每当傍晚系统切进深色模式，遮罩就用 `0.18s` 的柔和过渡动画淡入到你设好的压暗比例（比如 35% 或 50%）；到了第二天早上切回浅色模式，它又会自动把遮罩窗口彻底隐藏掉，白天连一点点合成器渲染开销都不占。

至于外接显示器插拔、改分辨率或者笔记本合盖休眠再唤醒的场景，程序也会实时监听 `didChangeScreenParametersNotification` 和 `didWakeNotification`，按照每块屏幕的 `CGDirectDisplayID` 自动重算并铺满遮罩尺寸，绝不会在副屏上留下一截尴尬的白边。

不过把这第一版挂在电脑上用了一阵子，我发现只压暗壁纸其实只解决了一半问题。

平时接上外接大显示器多窗口干活，桌面早就被铺得严严实实，晚上真正晃眼睛的，反而是主编辑器背后那堆亮白底色的浏览器页面、参考文档和聊天窗口。

市面上倒是有像 HazeOver 那样的窗口聚光灯工具，但我不想为了这点需求去向系统申请录屏权限或者辅助功能权限，更不想去改显示器的硬件 Gamma 色表把整块屏幕的颜色搞偏。我就琢磨，能不能顺着同一套窗口层级的路子，再加一层「专注遮罩」，把当前窗口背后的杂乱窗口也一块柔暗下去？

动手试了一下还真跑通了。程序只用系统公开只读的 `CGWindowListCopyWindowInfo` 读取当前在屏窗口顺序，过滤掉体积很小的悬浮条和非标准层，再把一张 `layer 0` 的半透明黑纱用 `order(.below, relativeTo:)` 稳稳垫在当前活动窗口的正下方。我还给它留了两种跟焦习惯，既可以只留眼前最前面这一扇窗原亮，也可以把当前前台软件连在一起的几扇分屏窗口一块留亮。遇到系统右上角弹出 `UserNotificationCenter` 通知横幅这类非 `.regular` 临时进程时，遮罩会稳稳锁住原来的锚点不乱闪，看全屏视频时也会识趣地自动退开。

本来以为到这就大功告成了，结果屏幕最顶上那条只有二十多像素高的系统菜单栏，结结实实给我上了一课。

一开始我的想法特别直白，既然不想把右上角的时间、电量和状态栏图标给盖灰了，那我把专注遮罩从菜单栏底沿往下铺，把顶上那条菜单栏空出来不就行了吗？结果代码一跑起来，屏幕正上方当场留出了一条明晃晃的亮带。底下桌面和后台窗口全暗下去了，唯独脑门顶上横着一条刺眼的白边，看着比不压暗还难受。

为了消掉那条亮边，我那两天钻进牛角尖里绕了一大圈远路。我先试着单独切了一条窄遮罩压到菜单栏顶上去，结果底色是暗了，上面的白色菜单字和图标也跟着变得灰扑扑的，而且上下两张遮罩在交界处哪怕叠上一像素，当场就会印出一道黑线。后来我又折腾顶边余弦羽化，甚至试过像水彩画一样做柔边渐变，想把那条分界线糊弄过去，结果越描越黑，怎么看都像屏幕顶上沾了一圈脏阴影，丑得我自己都看不下去。

就在我盯着屏幕发愁的时候，余光瞥了一眼屏幕底下的程序坞 Dock，突然一下子醒过味来了。

你想想看，为什么底下的 Dock 根本不用我单独写分条逻辑，它的毛玻璃底板自己就会跟着桌面变暗，而上面的应用图标却一点都没发灰？因为 Dock 本来就浮在 `layer 20` 上，比 `layer 0` 的专注遮罩高啊。那顶上的系统菜单栏呢？它在 `CGWindowLevel` 里排在更高的 24 和 25 层，本身就是一层带半透明合成材质的系统栏。

我之前搞的那些留白、切条、羽化渐变，全是在自己吓自己绕远路。想通这一层之后，我干脆把那些花里胡哨的修补代码全删了，直接让 `layer 0` 的主专注遮罩一路铺到屏幕最顶端，原原本本地垫在系统菜单栏的正下方。

重新编译跑起来的那一秒，我盯着屏幕顶上看了好半天。菜单栏的半透明底色顺着底下的黑纱自然暗了下去，跟桌面背景无缝融成了一片，连半条横向接缝都找不着，而浮在 24 层上面的白色菜单文字和状态栏图标依然亮得清清楚楚。

<figure class="case-study-figure">
  <img src="/media/dim-wallpaper/menubar-native-v22.webp" alt="DimWallpaper v2.2.0 菜单栏背景与桌面无缝一体变暗而白色菜单文字与图标保持原本亮度" width="3440" height="600" loading="lazy" decoding="async" />
  <figcaption>图 3 · DimWallpaper v2.2.0 顶部实拍：主遮罩直接铺至屏幕顶端垫在系统菜单栏正下方，菜单栏底色与桌面无缝同暗，白色文字与图标保持 100% 原亮。</figcaption>
</figure>

把最磨人的菜单栏啃下来之后，我在 `v2.2.0` 里顺手把交互面板也重排了一遍，做成了固定 `372pt` 宽的浅色毛玻璃 `NSPopover` 控制中心，顶栏和底栏固定，中间的滚动区去掉了生硬的白色滚动槽。除了调压暗比例和冷暖色温，我还加了一根 `0.08s` 到 `2.00s` 的连续过渡时长滑杆，配上了丝滑缓动、匀速线性、呼吸阻尼、海浪漫延、水墨晕染和天幕垂落六种 Core Animation 过渡动效，随手按一下 `⌃⌥⌘D` 或 `⌃⌥⌘F` 全局快捷键就能丝滑切换。

<figure class="case-study-figure">
  <img src="/media/dim-wallpaper/control-center-v22-light.webp" alt="DimWallpaper v2.2.0 浅色毛玻璃控制中心顶部压暗控制与底部 6 种过渡动效面板对比" width="1600" height="1000" loading="lazy" decoding="async" />
  <figcaption>图 4 · DimWallpaper v2.2.0 浅色毛玻璃控制中心：左侧调节压暗强度与菜单栏保留方式，右侧拖动 0.08s–2.00s 连续时长滑杆并实时预览 6 种过渡动效。</figcaption>
</figure>

平时切回浅色待命、命中豁免名单或者关掉遮罩的时候，淡出动画一播完，程序就会立刻停掉轮询并调用 `orderOut` 把遮罩窗口彻底移出屏幕，常驻在后台连一点离屏渲染都不占，实测空闲 CPU 稳稳停在 `0.0%`。

目前最新的 `v2.2.0` 安装包和源码都已经发在了 [DimWallpaper 作品页](/software/dim-wallpaper/) 与 [DimWallpaper v2.2.0 Release](https://github.com/xxkingstuggle/dim-wallpaper/releases/tag/v2.2.0) 上。如果你晚上写代码也既舍不得换掉喜欢的亮色壁纸，又嫌后台白花花的窗口晃眼，这层轻巧的黑纱刚好够用。
