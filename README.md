# 我的风格模板库

打开 [在线风格库](https://fangfar.github.io/design-template-library-site/) 或 [本地首页](index.html)，即可按名称、场景和关键词搜索。10 种风格各有 3 个可切换的场景演示。每个条目提供桌面和手机尺寸、浅深色、参考色板、设计规则和来源。复制地址栏中的链接即可分享选中的演示。

[原版与优化版对照](v2/index.html) 可以切换核对四套原有模板的改动。[原有预览](preview.html)

## 网页

两份暖纸示例共用底色、字体层级、悬浮导航和浅深主题，分别服务阅读和产品介绍。

| 模板 | 适合 | 打开 |
| --- | --- | --- |
| 暖纸编辑 · 个人主页 | 个人站、文章索引、作品与收藏目录 | [示例](v2/web/personal.html) · [设计说明](web/README.md#个人主页) |
| 暖纸编辑 · 软件官网 | 软件介绍、界面展示、获取入口 | [示例](v2/web/product.html) · [设计说明](web/README.md#软件官网) |

![暖纸风格预览，左侧是桌面个人主页，右侧是手机软件官网](previews/web.webp)

## 软件

| 模板 | 适合 | 打开 |
| --- | --- | --- |
| Morrow 式原生工具界面 | Android 工具、Windows 仪表盘、设置与数据列表 | [示例](v2/software/utility.html) · [设计说明](software/README.md#原生工具界面) |
| 分组素材图库 | 人像、姿势、穿搭和其他需要按组浏览的素材 | [示例](v2/software/gallery.html) · [设计说明](software/README.md#分组素材图库) |

你曾指定流量监控参考 Morrow 的原生体验，并确认过绘图组合的分组封面和二级分类。图库示例沿用了原生工具模板的配色，方便在同一个软件里使用。

![原生软件风格预览，左侧是浅色用量总览，右侧是深色手机图库](previews/software.webp)

## 跨平台补充

网页新增瑞士网格、新野兽派和便当盒网格。软件新增终端工作台、安静笔记和雾面玻璃。每个条目的参考来源可以从风格详情打开。四套原有模板的具体改法见 [参考案例与取舍](v2/references.html)。

## 复用与更新

- GitHub 仓库首页可直接查看上面的截图。克隆或下载仓库后，打开相应的 HTML 文件体验交互。
- 复用暖纸网页时，保留 `v2/web` 和 `v2/shared` 的相对位置。复用新增示例时，`style-demo/` 与 `styles-data.js`、`shared/` 位于同一级。替换示例文字、链接和数据即可。
- 原生软件按 [软件设计说明](software/README.md) 选用颜色、间距和交互。浏览器示例方便比对布局和状态。
- 新模板沿用同样的条目格式，记录来源、适用场景、视觉参数和关键交互，再附一个独立示例。来源和确认依据见 [设计来源](sources.md)。

## 生成网站文件

- 更新真实演示缩略图运行 `python scripts/capture_previews.py`，需要 Chrome、Playwright 与 Pillow。
- 运行 `python tests/preview_check.py` 检查目录和全部演示路由，运行 `python v2/tests/preview_check.py` 检查原版和优化版对照。
- `python scripts/build_pages.py <空目录>` 生成 GitHub Pages 使用的静态站点文件。网站从 [发布仓库](https://github.com/fangfar/design-template-library-site) 的 `main` 根目录部署，域名可在其 [Pages 设置](https://github.com/fangfar/design-template-library-site/settings/pages) 中管理。
