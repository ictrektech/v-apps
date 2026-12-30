# VAI 应用与下载中心

https://vai.vivibit.com/ 由 main 分支的 docs 目录发布。

产品图和标志取自 https://www.vivibit.com/ 首页 E1001、E1005 Pro 对应区块。桌面应用使用本机全窗口截图，使用公开示例项目或在公开前遮盖私人会话标题。保留截图原始比例。下载区直接在 HTML 中保留各平台的下载按钮和最近核实的直链，再向 GitHub Releases 查询最新正式版。更新快照时只保留公开版本号、文件名和下载地址。

修改 gallery.jsx 后，将文件复制到独立构建目录，安装 react@19.3.1、react-dom@19.3.1、glisse@1.0.2 和 esbuild@0.28.2，运行 `npx esbuild gallery.jsx --bundle --minify --legal-comments=linked --outfile=gallery.js`，将 gallery.js 和 gallery.js.LEGAL.txt 同步到 docs。

导航栏的 VIVIBIT App、蓝色下载按钮和首页首屏的下载按钮均指向移动端下载区 `#connect`。移动端下载区底部的向下箭头可直达 ViviAgent 桌面版下载区，向下滚动至桌面版标题时自动隐藏。VIVIBIT App 的设备概览和文件浏览截图来自实机，图标和发现设备截图取自 [App Store](https://apps.apple.com/us/app/vivibit-connect/id6760390147)，保存在 `docs/connect/`。七种语言共用原图，按钮和图片说明随网站语言切换。Android 按钮暂时直链本仓库 GitHub Release 的 APK。正式下载地址公布后，替换 `docs/index.html` 中 Android 按钮的 `href`，确认下载正常后再撤下临时文件。

## 网站语言

网站跟随浏览器首选语言，支持简体中文、繁體中文、English、日本語、한국어、Русский 和 Français。其他语言使用英文。导航菜单可手动切换或恢复自动选择，偏好存于 localStorage 的 vai.language。两种中文链接到中文手册，其余语言链接到英文手册。

静态内容在 docs/index.html 中通过 data-key 对应 docs/locales.js，简体中文和英文保留正文与 data-en。交互内容见 gallery.jsx、docs/locales.js 和 docs/downloads.js。截图保留完整界面和原始比例，使用示例数据，排除报错、隐私信息和加载画面。简体图在 docs/，其他语言在对应子目录。新增译本截图后在 locales.js 对应语言的 screens 中登记文件名（不含扩展名），缺少的界面回退至英文。Gitea 共用英文截图，轨迹示意图按语言分别提供。

ViviPI 仅提供桌面安装包。下载区按 GitHub 最新正式发布的文件名匹配 Mac arm64 和 Windows x64，查询失败时保留 `docs/index.html` 中的下载链接。ViviPI 的中英文完整项目工作区截图分别放在 `docs/` 和对应的英文目录 `docs/en/`。

ViviAgent 的局域网主机介绍位于 #shared 的「VOS 主机」标签页，适用于全部四款 ViviAgent 桌面客户端。更新 agent-lan.webp 时，用 ViviChamber 完整窗口截图，左侧展开至少两台 VOS 主机，右侧打开选中主机的应用管理页面。客户端与 VOS 分别切换为目标语言，缺少对应语言时使用英文。

ViviAgent 系列包括 ViviHarness、ViviCode、ViviChamber 和 ViviPi。ViviHarness 排在 Agent 展示和下载区首位，采用 VOS 网页版截图。按最新正式发布逐项匹配 ViviHarness-<版本>-mac-arm64.dmg、-win-x64.exe 和 ViviHarness_<版本>_pull.tar，兼容旧名 v-harness。缺失的平台显示暂无下载文件，刷新页面后自动获取新链接。

各语言的文案按当地用户的习惯独立撰写，保留产品名称、操作含义和权限提示。繁体中文采用台湾常用词汇与句式，避免直接转换简体字。示例提问采用当地用户实际会向助手提出请求的说法。更新后检查七种语言在手机和桌面上的显示效果。

### Mobile downloads

The #connect section presents VIVIBIT App and ViviBot side by side above 960 px and stacks them on narrower screens. Keep the ViviBot tab and download block in sync with the iOS simulator captures in docs/vivibot. Change botStore in all seven locales and the default Chinese label when the App Store listing becomes public.
