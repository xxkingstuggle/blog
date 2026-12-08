---
title: 只想把壁纸调暗，为什么要管窗口层级
pubDate: 2026-11-11
updatedDate: 2026-12-08
description: DimWallpaper 不改原图，而是在壁纸上面叠一层窗口。层级放对了，桌面图标才不会一起变暗。
kind: project
presentation: article
tags: [macOS, AppKit, 桌面工具]
cover: ../../assets/projects/dim-wallpaper-cover.png
coverAlt: DimWallpaper 菜单栏调暗与专注模式控制面板
coverCaption: DimWallpaper 历史界面图，展示壁纸调暗与专注设置，不作为所有系统版本的实测证明。
---

系统切到深色模式，壁纸不一定跟着暗下来。

页面和窗口都变暗了，背后还是一张很亮的图。可以换壁纸，也可以找一对日夜图片。但我想做的是保留这张图，需要时让它暗一点。

[DimWallpaper](/software/dim-wallpaper/) 用的办法，是叠一层半透明窗口。

这层窗口放在哪里，比颜色设成什么更重要。

如果随便拿一个全屏黑窗口盖住桌面，壁纸确实暗了，图标和文件名也一起灰掉。要留下清楚的图标，遮罩就得夹在壁纸层和桌面图标层之间。

macOS 把它们放在不同的窗口层级，代码里可以用 `CGWindowLevelForKey` 查询。壁纸遮罩放在 `.desktopWindow` 上方，同时低于 `.desktopIconWindow`。

```swift
let desktopLevel = Int(CGWindowLevelForKey(.desktopWindow))
window.level = NSWindow.Level(rawValue: desktopLevel + 1)
window.ignoresMouseEvents = true
```

后面那句同样不能省。

看起来像一层颜色，对系统来说仍然是窗口。如果它吃掉鼠标事件，双击文件、拖选图标就会受影响。它也不应该获得键盘焦点，或者混进窗口切换列表里。

接下来才是日常使用的小事。跟随系统外观，换显示器后重新计算覆盖范围，暂停时隐藏遮罩。每一个动作都在提醒我，桌面不是一张固定尺寸的截图。

后来加入的专注模式，处理的是另一层内容。

它不是继续把壁纸加黑，而是尝试把前台窗口背后的应用压暗。这样就要识别当前窗口顺序，决定遮罩压在哪扇窗下面，还要考虑菜单栏、Dock 和多屏的范围。

两种调暗看起来接近，放置的位置却不同。因此在面板里也把它们分开，不用一个强度滑块同时控制所有东西。

v2.2.0 继续调整了菜单栏遮罩和面板，也加了过渡时长与动效选择。不过多屏、全屏窗口和系统面板的组合很多，不能从几张界面图推断所有情况都没问题。

这个工具没有改变显示器的硬件亮度，也没有重写原来的壁纸文件。关闭它，叠加的窗口一起退出。这样一个小功能，倒是让我花了不少时间理解屏幕上的东西究竟谁在谁上面。
