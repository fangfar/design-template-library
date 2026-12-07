# UI 风格模板库

一个可以实际操作的网页与 UI 风格库，汇集 StyleKit 的开源风格、模板和动效、Liquid Glass 的交互组件，以及自制样站。你可以按场景或布局筛选，对照桌面和手机预览，再查看组件代码、下载模板或前往上游仓库。

[在线体验](https://design.xvyan.cn/) · [Liquid Glass](https://design.xvyan.cn/liquid-glass/) · [设计资源库](https://design.xvyan.cn/resources/)

本地预览可直接打开 [index.html](index.html)。第三方素材的来源、署名与许可见对应栏目。

## StyleKit 公开素材

本地收录来自 [StyleKit 开源目录](https://github.com/AnxForever/stylekit/tree/d5c1139f3ed72115594ccc2bc8f78993e08b6512) 的 700 条公开记录，包括 151 套风格、42 套模板、60 个动效，以及配色、提示词与组件模式。另保留了 12 个主题合集的入口。37 套模板可下载原版项目 ZIP，5 套独立模板提供原仓库链接。体验包按来源许可证展示公开信息。风格详情包括原站整页导出的站内预览、设计规则、令牌、组件代码和原版交互链接。

可用 Python、Git 和 Node.js 运行 `python -B scripts/build_stylekit_library.py` 重建公开素材，再运行 `python -B scripts/build_stylekit_showcases.py` 同步原站整页导出。两个脚本保留共用样式与许可证。

## 我的样站

打开 [我的样站](index.html#catalog)，按排版、结构和材质浏览 10 套自制样站。点击卡片即可在站内试用，并切换桌面和手机宽度，预览里的「独立打开」可查看单独的网站。点「风格说明」查看内容排版、组件状态和布局样张。

组件对照包含按钮、表单、列表、导航、卡片的常态、选中、禁用，能试用悬停、键盘焦点和操作反馈。布局页为每种风格展示一份带内容的构图，打开「显示分区」即可看到各区的职责。每套详情还解释色彩用途、字体与间距，并附外部案例来源。

## Liquid Glass 专题

[打开 Liquid Glass 专题](liquid-glass/index.html)可试用 20 项组件与动效和 53 份官方交互示例，切换手机与桌面预览、深浅主题，查看原始 TSX、安装命令和参数。专题以独立预览页运行 React/WebGL2，支持直接打开本地 HTML。

[资料包](liquid-glass/upstream.zip)包含原项目的组件与示例源码、英土双语 Markdown、更新日志、`llms.txt`、shadcn 注册表和 Agent 技能。项目快照对应 [Liquid Glass UI v3.1.5 的源码提交](https://github.com/bilalgursen/liquid-glass/tree/6dedc5d0e7f54b04740bf250d82dab23f9f0a72e)，附有 [MIT 许可](liquid-glass/LICENSE.txt)。用 Node.js 24、pnpm 和 Git 运行 `python scripts/build_liquid_glass.py` 可重建静态文件。

## 设计资源库

[打开设计资源库](resources/index.html)，可浏览 StyleKit 的字体配对、渐变、阴影、背景纹理、WebGL2 着色器和开源设计项目。预览支持筛选和代码复制，开源项目提供各自的演示、GitHub 和许可证。该目录固定到 [StyleKit 源码版本](https://github.com/AnxForever/stylekit/tree/d5c1139f3ed72115594ccc2bc8f78993e08b6512)，可用 Node.js、npm 和 Git 运行 `python scripts/build_stylekit_resources.py` 重建。

## 样式复用

- 详情页可下载包含两种主题的色板 CSS，以 `.style-风格标识` 为作用域，深色使用 `data-theme="dark"`。
- [specimens.css](specimens.css) 提供通用结构和各风格的版式、边界与交互状态。检查对应的 `data-style` 规则，即可选取需要的拓扑与组件处理。
- [specimens.js](specimens.js) 负责生成样张，[reading-samples.js](reading-samples.js) 和 [layout-samples.js](layout-samples.js) 保存各风格的排版与构图内容，[styles-data.js](styles-data.js) 保留风格角色与参考链接。

## 本地检查

运行 `python -B tests/stylekit_public_check.py` 检查公开素材、整页预览、动效和模板下载。`tests/library_check.py`、`tests/showcase_check.py`、`tests/liquid_glass_check.py` 和 `tests/resources_check.py` 检查自制样站、Liquid Glass 和设计资源库。这些检查需要 Chrome 和 Playwright。更新自制样站的首屏图片可运行 `python scripts/capture_previews.py`，另需 Pillow。
