# UI 风格模板库

一个可以实际操作的网页与 UI 风格库，汇集 Stringers、StyleKit 和 Liquid Glass 的设计素材。发现页可切换精选、网页风格、页面模板与配色方案，点封面进入详情，展开「全部分类」可查看完整目录。按 `/` 可以搜索四个栏目的素材，提交搜索或进入栏目时才加载完整目录。详情页可直接分享，返回列表时保留搜索与筛选条件。

[在线体验](https://design.xvyan.cn/) · [Stringers 素材](stringers/index.html) · [Liquid Glass](https://design.xvyan.cn/liquid-glass/) · [设计资源库](https://design.xvyan.cn/resources/)

本地预览可直接打开 [index.html](index.html)。第三方素材的来源、署名与许可见对应栏目。从主站带来的主题仅保留在当前标签页。直接点击主题按钮时，选择会保存在本地浏览器。

## Stringers 素材

[打开 Stringers 素材库](stringers/index.html)浏览 2,748 条公开设计条目，包含 UI 风格、品牌设计、交互动效、引导与付费墙、商店页、推广视频和设计工具七类。301 套 UI 风格附站内浏览器样例与应用说明，300 份品牌规范提供开源 Markdown 原文件。可编辑的配色与 CSS 令牌可以在站内试用、复制或下载。

详情页可直接查看风格的排版和组件参数、动效的技术栈和源文件信息，以及引导、商店页和推广视频的基础信息。每项素材保留原站入口。附来源与许可的[素材包](stringers/data/stringers-materials.zip)包含 613 份可公开下载的资料。素材来自 [Stringers 公开目录](https://stringers.io/styles/)及其[开源仓库](https://github.com/komako-workshop/stringers/tree/d0281cf308850d370acc0201feba179ba5cb7953)，详见[来源说明](stringers/data/%E6%9D%A5%E6%BA%90%E8%AF%B4%E6%98%8E.md)。

风格详情可按需查看 301 套参考图。100 个动效均可播放原站录屏，其中 66 个还提供交互演示。媒体由 Stringers 提供，详情页保留原站入口。[Stringers 服务条款](https://stringers.io/terms.html)

本机素材库额外提供 301 份 Stringers 原始 `DESIGN.md` 和 197 份动效源码（100 份 SwiftUI、97 份 Expo）。本机可在详情中切换、阅读、复制和下载这些文件。源码缓存在 Git 忽略的 `stringers/data/local-source/`。

更新目录时，将 Stringers 仓库检出到上述提交，运行 `python -B scripts/build_stringers_library.py <Stringers 仓库路径> --date YYYY-MM-DD`。用 `--local-sources` 同步本机原文件，也可用 `--snapshot` 重新导入已保存的上游索引。

## StyleKit 公开素材

本地收录来自 [StyleKit 开源目录](https://github.com/AnxForever/stylekit/tree/d5c1139f3ed72115594ccc2bc8f78993e08b6512) 的 700 条公开记录，包括 151 套风格、42 套模板、60 个动效，以及配色、提示词与组件模式。另保留了 12 个主题合集的入口。37 套模板可下载原版项目 ZIP，5 套独立模板提供原仓库链接。体验包按来源许可证展示公开信息。风格详情包括原站整页导出的站内预览、设计规则、令牌、组件代码和原版交互链接。

可用 Python、Git 和 Node.js 运行 `python -B scripts/build_stylekit_library.py` 重建公开素材，再运行 `python -B scripts/build_stylekit_showcases.py` 同步原站整页导出。两个脚本保留共用样式与许可证。

## Liquid Glass 专题

[打开 Liquid Glass 专题](liquid-glass/index.html)可试用 20 项组件与动效和 53 份官方交互示例，切换手机与桌面预览、深浅主题，查看原始 TSX、安装命令和参数。专题以独立预览页运行 React/WebGL2，支持直接打开本地 HTML。

[资料包](liquid-glass/upstream.zip)包含原项目的组件与示例源码、英土双语 Markdown、更新日志、`llms.txt`、shadcn 注册表和 Agent 技能。项目快照对应 [Liquid Glass UI v3.1.5 的源码提交](https://github.com/bilalgursen/liquid-glass/tree/6dedc5d0e7f54b04740bf250d82dab23f9f0a72e)，附有 [MIT 许可](liquid-glass/LICENSE.txt)。用 Node.js 24、pnpm 和 Git 运行 `python scripts/build_liquid_glass.py` 可重建静态文件。

## 设计资源库

[打开设计资源库](resources/index.html)，可浏览 StyleKit 的字体配对、渐变、阴影、背景纹理、WebGL2 着色器和开源设计项目。预览支持筛选和代码复制，开源项目提供各自的演示、GitHub 和许可证。该目录固定到 [StyleKit 源码版本](https://github.com/AnxForever/stylekit/tree/d5c1139f3ed72115594ccc2bc8f78993e08b6512)，可用 Node.js、npm 和 Git 运行 `python scripts/build_stylekit_resources.py` 重建。

首页的搜索索引 `library-extras.js` 只保存 20 个玻璃组件、30 个着色器和 6 个开源设计项目的检索信息。更新组件或资源目录时核对这些名称和标识。首页将同属 StyleKit 的字体、渐变、阴影和纹理集中在设计资源下，每条搜索结果只列一次。

## 本地检查

运行 `python -B tests/library_navigation_check.py` 检查全站导航、跨库搜索和详情返回。运行 `python -B tests/stringers_check.py` 检查 Stringers 的筛选、预览与下载。`tests/stylekit_public_check.py`、`tests/liquid_glass_check.py` 和 `tests/resources_check.py` 分别检查 StyleKit、Liquid Glass 和设计资源库。这些检查需要 Chrome 和 Playwright。
