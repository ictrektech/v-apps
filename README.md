# VAI 应用与下载中心

https://vai.vivibit.com/ 由 main 分支的 docs 目录发布。

产品图和标志取自 https://www.vivibit.com/ 首页 E1001、E1005 Pro 对应区块。桌面应用使用本机全窗口截图，公开前遮盖会话标题。保留截图原始比例。下载区先读取 releases.js 快照，再向 GitHub Releases 查询最新正式版。更新快照时只保留公开版本号、文件名和下载地址。

修改 gallery.jsx 后，将文件复制到独立构建目录，安装 react@19.3.1、react-dom@19.3.1、glisse@1.0.2 和 esbuild@0.28.2，运行 `npx esbuild gallery.jsx --bundle --minify --legal-comments=linked --outfile=gallery.js`，将 gallery.js 和 gallery.js.LEGAL.txt 同步到 docs。

## 网站语言

首次访问读取浏览器首选语言。中文（zh、zh-CN、zh-TW 等）显示简体中文，其他语言显示英文。导航栏的 EN / 中文 按钮切换语言，偏好保存在当前站点的 localStorage（vai.language）。清除该项可恢复自动选择。静态文案位于 docs/index.html 的正文和 data-en 属性中，交互内容由 gallery.jsx 和 docs/downloads.js 提供。

ViviPI 仅提供桌面安装包。下载区按 GitHub 最新正式发布的文件名匹配 Mac arm64、Mac x64 和 Windows x64，查询失败或文件不全时保留 `docs/releases.js` 中的下载链接。ViviPI 的 VOS 主机与 MiniSkydive 界面截图分别放在 `docs/` 和对应的英文目录 `docs/en/`。
