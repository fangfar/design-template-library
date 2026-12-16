"""Build a Stringers reference index and bundle from a verified source checkout.

Use --snapshot to reuse raw public index responses. Use --local-sources to save
official design and code exports for the local library. Those files stay out of Git.
"""

import argparse
import csv
import json
from collections import Counter
from concurrent.futures import ThreadPoolExecutor
from http.client import IncompleteRead
from pathlib import Path
import re
import subprocess
from tempfile import NamedTemporaryFile
from time import sleep
from urllib.error import HTTPError, URLError
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen
from zipfile import ZIP_DEFLATED, ZipFile, ZipInfo

from stringers_facts import add_facts


SITE = "https://stringers.io/"
REPO = "https://github.com/komako-workshop/stringers"
REVISION = "d0281cf308850d370acc0201feba179ba5cb7953"
OUTPUT = Path(__file__).resolve().parents[1] / "stringers" / "data"
ARCHIVE_ROOT = "data/local-source/"
MAX_SOURCE_BYTES = 2 * 1024 * 1024
AGENT = "DesignTemplateLibraryStringersIndex/1.0"
PUBLIC_INDEXES = {
    "style-catalog": "styles/catalog.json",
    "style-index": "styles/index.tsv",
    "brands": "brands/",
    "motion-catalog": "motion/catalog.json",
    "flow-index": "flows/index.tsv",
    "ads-index": "ads/ads_814_index.json",
    "aso-index": "aso/aso_1000_index.json",
}
GROUPS = (
    ("styles", "UI 风格", "查看设计规范、色板和可操作的配色预览。", "styles/"),
    ("brands", "品牌设计", "可下载的品牌设计研究文档和配色标本。", "brands/"),
    ("motion", "交互动效", "按交互类型和技术栈查找原站动效及源代码。", "motion/"),
    ("flows", "引导与付费墙", "从真实应用的引导流程和付费墙查案例。", "flows/"),
    ("aso", "商店页", "查找应用商店页面和常见截图呈现方式。", "aso/"),
    ("ads", "推广视频", "按应用类别查找广告和创意做法。", "ads/"),
    ("tools", "设计工具", "预检、出图工具和实际搭建时需要的文档。", "preflight/"),
)
LAYOUTS = {
    "editorial-list": ("图文列表", "用标题层级区分内容，给列表项一条明确的阅读路径。"),
    "visual-grid": ("图库网格", "先定缩略比例和网格密度，让筛选、选中与预览有各自的状态。"),
    "hero-metric": ("数字看板", "保留一个大指标作为焦点，单位、时间范围和其余指标退居次级。"),
    "tactile-tool": ("工具界面", "围绕最常用操作组织工具，优先验证触控尺寸和即时反馈。"),
    "atmosphere-media": ("沉浸媒体", "把媒体放在阅读第一层，让播放控制和说明有稳定的停靠位置。"),
    "timeline-tracker": ("日程时间轴", "让日期或进度成为定位点，长内容使用低干扰的连续阅读布局。"),
    "playful-guide": ("分步引导", "每屏交代一个操作，延续清晰的进度、回退和完成反馈。"),
    "data-console": ("数据面板", "按量纲组织数据，在工具提示和标签中补齐背景和统计口径。"),
}
MATERIALS = {
    "flat": "平面", "paper": "纸面", "glass": "玻璃", "illustrated": "插画", "tactile": "拟物",
    "photo-poster": "图片海报", "neon": "霓虹", "neon-glow": "霓虹",
}
TYPEFACES = {
    "sans": "无衬线", "serif": "衬线", "condensed": "窄体", "rounded": "圆体", "mono": "等宽", "display": "展示字体",
}
FLOW_CATEGORIES = {
    "Fitness": "健身", "Diet & Nutrition": "饮食与营养", "Finance": "财务", "Productivity": "效率", "Utilities": "工具",
    "Health & Fitness": "健康与健身", "Education": "教育", "Photo & Video": "照片与视频", "Lifestyle": "生活", "Music": "音乐",
}


def git_bytes(repo, *args):
    return subprocess.check_output(["git", "-C", str(repo), *args])


def read_export(url, *, code=False):
    request = Request(url, headers={"User-Agent": AGENT})
    for attempt in range(3):
        try:
            with urlopen(request, timeout=20) as response:
                final = urlsplit(response.geturl())
                if final.scheme != "https" or final.netloc != "stringers.io":
                    raise ValueError(f"Unexpected export URL: {response.geturl()}")
                if code and (not final.path.startswith("/motion/code/") or
                             response.headers.get_content_type() == "text/html"):
                    raise ValueError(f"Expected a code export: {url}")
                return response.read(MAX_SOURCE_BYTES + 1) if code else response.read()
        except (URLError, TimeoutError, IncompleteRead) as error:
            permanent = isinstance(error, HTTPError) and error.code not in {429, 500, 502, 503, 504}
            if permanent or attempt == 2:
                raise RuntimeError(f"Unable to download Stringers export: {url}") from error
            sleep(attempt + 2)


def packages(snapshot):
    def read(item):
        key, path = item
        if snapshot:
            return key, (snapshot / key).read_text(encoding="utf-8")
        return key, read_export(urljoin(SITE, path)).decode("utf-8")

    with ThreadPoolExecutor(max_workers=4) as pool:
        return dict(pool.map(read, PUBLIC_INDEXES.items()))


def table(text):
    return csv.DictReader(text.splitlines(), delimiter="\t")


def hex_colors(*colors):
    return list(dict.fromkeys(color.upper() for color in colors if color and re.fullmatch(r"#[\da-fA-F]{6}", color)))


def record(group, key, title, source, *, tags=(), **values):
    item = {
        "id": f"{group}-{key}", "title": title, "group": group,
        "kind": "local" if values.get("fileUrl") else "reference",
        "sourceUrl": urljoin(SITE, source), "tags": list(dict.fromkeys(tag for tag in tags if tag)),
    }
    item.update(values)
    return item


def upstream_file(label, url, format, path):
    archive = ARCHIVE_ROOT + path
    return {"label": label, "url": url, "format": format,
            "archiveUrl": archive, "archiveScript": archive + ".js"}


def style_specs(data, payloads):
    rows = {row["slug"]: row for row in table(data["style-index"])}
    for style in json.loads(data["style-catalog"])["styles"]:
        key, title = style["slug"], style["name"]
        row = rows[key]
        mode = "浅色" if style["mode"] == "light" else "深色"
        palettes = hex_colors(style["bg_hex"], *style["swatches"])
        layout_labels, layout_notes = zip(*(LAYOUTS[name] for name in row["skeleton"].split(",")))
        material = MATERIALS.get(row["material"], row["material"])
        typeface = TYPEFACES.get(row["typeface"], row["typeface"])
        description = f"{mode}基底，{material}质感，适用于{'、'.join(layout_labels)}。"
        file = f"styles/{key}.md"
        design_url = urljoin(SITE, "styles/" + style["card_url"])
        lines = [f"# {title}", "", description, "", "## 配色", "", "```css", ":root {",
                 f"  --canvas: {palettes[0]};"]
        lines.extend(f"  --swatch-{i}: {value};" for i, value in enumerate(palettes[1:], 1))
        lines.extend(["}", "```", "", "## 布局应用", "", f"- 排版方向：{typeface}。"])
        lines.extend(f"- {label}：{note}" for label, note in zip(layout_labels, layout_notes))
        lines.extend(["- 从色板中选一个动作强调色，文字颜色按实际背景验证对比度。", "", "## 来源", "",
                      f"配色与风格分类来自 [Stringers]({SITE}styles/?s={key})。应用说明由本站撰写。",
                      f"查看 [Stringers 原规范]({design_url})。", ""])
        payloads[file] = "\n".join(lines).encode("utf-8")
        yield record("styles", key, title, f"styles/?s={key}", tags=(mode, *layout_labels, material, typeface),
                     description=description, fileUrl="data/" + file, format="Markdown", license="本站整理",
                     palette=palettes, previewUrl=f"preview/index.html?id=styles-{key}",
                     upstreamFiles=[upstream_file("原站 DESIGN.md", design_url, "Markdown", file)],
                     media=[{"kind": "image", "url": urljoin(SITE, f"styles/refs/{key}.jpg"),
                             "label": f"{title} 风格参考图", "attribution": "参考图由 Stringers 提供。",
                             "scope": "public"}])


def brand_specs(data, repo, payloads):
    start = data["brands"].index("const BRANDS = ") + len("const BRANDS = ")
    brands, _ = json.JSONDecoder().raw_decode(data["brands"][start:])
    paths = set(git_bytes(repo, "ls-tree", "--name-only", "-r", REVISION, "design-md").decode().splitlines())
    imported = set()
    for brand in brands:
        key = brand["slug"]
        original = f"design-md/{key}/DESIGN.md"
        if original not in paths:
            continue
        imported.add(original)
        file = f"brands/{key}/DESIGN.md"
        payloads[file] = git_bytes(repo, "show", f"{REVISION}:{original}")
        palettes = hex_colors(brand["bg"], *(pair[0] for pair in brand["pal"]), brand["acc"])
        mode = "浅色" if brand["mode"] == "light" else "深色"
        yield record("brands", key, brand["name"], f"brands/?s={key}", tags=(brand["cat"], mode),
                     fileUrl="data/" + file, format="Markdown", license="MIT", palette=palettes,
                     previewUrl=f"preview/index.html?id=brands-{key}",
                     description="设计研究文档，包含颜色、字号、布局和使用规范。",
                     files=[{"label": "GitHub 原文件", "url": f"{REPO}/blob/{REVISION}/{original}"}])
    if imported != paths - {"design-md/README.md"}:
        raise ValueError("Some GitHub DESIGN.md specs have no matching brand gallery record")


def web_references(data):
    for motion in json.loads(data["motion-catalog"])["items"]:
        key = motion["slug"]
        platforms = [(label, motion.get(stack)) for label, stack in [("SwiftUI", "swiftui"), ("Expo", "expo")]]
        variants = [(label, stack) for label, stack in platforms if stack and stack.get("code")]
        extra = {"previewUrl": urljoin(SITE, motion["play"])} if motion.get("play") else {}
        if not extra:
            video = next((stack["video"] for _, stack in variants if stack.get("video")), None)
            if video:
                extra["previewUrl"] = urljoin(SITE, video)
        preview_label = "可交互" if motion.get("play") else "录屏参考"
        media = []
        if motion.get("play"):
            media.append({"kind": "embed", "url": urljoin(SITE, motion["play"]),
                          "label": "交互演示", "scope": "public"})
        for label, stack in platforms:
            if stack and stack.get("video"):
                media.append({"kind": "video", "url": urljoin(SITE, stack["video"]),
                              "label": f"{label} 录屏", "scope": "public"})
        extensions = {"SwiftUI": "swift", "Expo": "tsx"}
        sources = []
        for label, stack in variants:
            language = extensions[label]
            sources.append(upstream_file(f"{label} 源码", urljoin(SITE, stack["code"]),
                                         "Swift" if label == "SwiftUI" else "TSX",
                                         f"motion/{key}/{language}.{language}"))
        yield record("motion", key, motion["title"], f"en/motion/{key}/",
                     tags=(motion["category_zh"], preview_label, *(label for label, _ in variants)),
                     description=motion["en"], **extra,
                     upstreamFiles=sources, media=media,
                     files=[{"label": f"{label} 录屏", "url": urljoin(SITE, stack["video"])}
                            for label, stack in variants if stack.get("video") and urljoin(SITE, stack["video"]) != extra.get("previewUrl")])

    for flow in table(data["flow-index"]):
        category = flow["category_en"]
        yield record("flows", flow["slug"], flow["name"], f"flows/{flow['slug']}/",
                     tags=(FLOW_CATEGORIES.get(category, category),),
                     files=[{"label": "查看流程文档", "url": flow["card_url"]}])

    ads = json.loads(data["ads-index"])
    for ad in ads["ads"]:
        key = ad["id"]
        title = f"{ad['app']} · {ad['dur']:g} 秒广告" if ad.get("dur") else f"{ad['app']} · 广告"
        yield record("ads", key, title, f"ads/?ad={key}", tags=("视频案例", ad["cat"]),
                     files=[{"label": "查看视频拆解", "url": urljoin(SITE, f"en/ads/reports/{key}.md")}])
    for pattern in ads["plays"]:
        yield record("ads", pattern["id"], pattern["name"], f"ads/plays/{pattern['id']}.md", tags=("创意方法",))

    aso = json.loads(data["aso-index"])
    for app in aso["apps"]:
        yield record("aso", app["id"], app["title"], f"aso/?app={app['id']}", tags=("应用案例", app["cat"]),
                     files=[{"label": "查看商店页拆解", "url": urljoin(SITE, f"en/aso/reports/{app['id']}.md")}])
    for pattern in aso["patterns"]:
        yield record("aso", pattern["id"], pattern["name"], f"aso/patterns/{pattern['id']}.md", tags=("截图方法",))


def tool_references(repo, payloads):
    local_tools = (
        ("skill", "Stringers Skill 使用文档", "skills/stringers/SKILL.md", "tools/SKILL.md", "Markdown", "start.html"),
        ("preflight", "App Store 预检", "skills/stringers/scripts/stringer-preflight", "tools/scripts/stringer-preflight", "Python", "preflight/"),
        ("aso-export", "商店截图出图脚本", "skills/stringers/scripts/render-aso.py", "tools/scripts/render-aso.py", "Python", "aso/"),
    )
    for key, title, path, file, kind, source in local_tools:
        payloads[file] = git_bytes(repo, "show", f"{REVISION}:{path}")
        yield record("tools", key, title, source, tags=("文档" if kind == "Markdown" else "脚本",),
                     fileUrl="data/" + file, format=kind, license="MIT",
                     files=[{"label": "GitHub 原文件", "url": f"{REPO}/blob/{REVISION}/{path}"}])
    references = (
        ("design", "移动端 UI 设计使用说明", "styles/"),
        ("motion", "移动端动效使用说明", "motion/"),
        ("flows", "引导与付费墙使用说明", "flows/"),
        ("ads", "推广视频使用说明", "ads/"),
        ("aso", "应用商店页使用说明", "aso/"),
        ("preflight", "App Store 过审使用说明", "preflight/"),
        ("market", "选题与市场资料使用说明", "start.html"),
        ("mobile-stacks", "移动端框架设计落地说明", "styles/"),
        ("craft-floor", "移动界面设计检查项", "styles/"),
    )
    for key, title, source in references:
        path = f"skills/stringers/references/{key}.md"
        file = f"tools/references/{key}.md"
        payloads[file] = git_bytes(repo, "show", f"{REVISION}:{path}")
        yield record("tools", "guide-" + key, title, source, tags=("文档",),
                     fileUrl="data/" + file, format="Markdown", license="MIT",
                     files=[{"label": "GitHub 原文件", "url": f"{REPO}/blob/{REVISION}/{path}"}])
    tools = (
        ("info-plist-app-store-checker", "应用权限声明检查"),
        ("privacyinfo-xcprivacy-generator", "隐私清单生成器"),
        ("ios-app-icon-size-generator", "iOS 应用图标尺寸生成"),
        ("app-store-keyword-character-counter", "商店页关键词长度检查"),
        ("app-store-screenshot-sizes-calculator", "商店截图尺寸校验"),
        ("ios-subscription-proceeds-calculator", "订阅收益测算"),
        ("apple-app-site-association-validator", "应用关联配置校验"),
    )
    for key, title in tools:
        yield record("tools", key, title, f"en/guides/{key}/", tags=("在线工具",))


def store_export(path, content):
    with NamedTemporaryFile(dir=path.parent, delete=False) as temporary:
        target = Path(temporary.name)
        try:
            temporary.write(content)
            temporary.close()
            target.replace(path)
        finally:
            temporary.close()
            target.unlink(missing_ok=True)


def write_local_sources(entries, data):
    style_exports = {
        urljoin(SITE, "styles/" + row["card_url"]): row["design_md"].encode("utf-8")
        for row in json.loads(data["style-catalog"])["styles"]
    }
    files = [file for entry in entries for file in entry.get("upstreamFiles", [])]
    root = OUTPUT / "local-source"

    def archive(file):
        url = file["url"]
        relative = file["archiveUrl"].removeprefix(ARCHIVE_ROOT)
        if not re.fullmatch(r"(?:styles/[a-z0-9_-]+\.md|motion/[a-z0-9_-]+/(?:swift\.swift|tsx\.tsx))", relative):
            raise ValueError(f"Unexpected archive path: {relative}")
        target = root / relative
        raw = style_exports.get(url)
        if raw is None:
            raw = target.read_bytes() if target.is_file() else read_export(url, code=True)
        if not raw or len(raw) > MAX_SOURCE_BYTES:
            raise ValueError(f"Invalid export size: {url}")
        body = raw.decode("utf-8")
        if body.lstrip().lower().startswith(("<!doctype html", "<html")):
            raise ValueError(f"Expected source text: {url}")
        target.parent.mkdir(parents=True, exist_ok=True)
        store_export(target, raw)
        script = "window.STRINGERS_ARCHIVED_SOURCES ??= Object.create(null);\n"
        key = json.dumps(file["archiveUrl"])
        script += f"window.STRINGERS_ARCHIVED_SOURCES[{key}] = {json.dumps(body, ensure_ascii=True)};\n"
        store_export(target.with_name(target.name + ".js"), script.encode("utf-8"))
        return file["archiveUrl"]

    with ThreadPoolExecutor(max_workers=4) as pool:
        paths = list(pool.map(archive, files))
    manifest = f"window.STRINGERS_ARCHIVED_FILES = {json.dumps(paths)};\n".encode("utf-8")
    store_export(root / "manifest.js", manifest)
    print(f"{len(paths)} original files in the local-only archive")


def write_first_page(groups, entries):
    """Match the interleaved order of the unfiltered grid without detail payloads."""
    from itertools import islice, zip_longest

    columns = {group["id"]: [] for group in groups}
    for entry in entries:
        columns[entry["group"]].append(entry)
    ordered = (item for row in zip_longest(*columns.values()) for item in row if item)
    fields = ("id", "group", "title", "kind", "description", "palette", "imageUrl")
    cards = [{k: item[k] for k in fields if k in item} for item in islice(ordered, 24)]
    preview = {"groups": groups, "entries": cards, "localCount": sum(e["kind"] == "local" for e in entries)}
    script = "window.STRINGERS_FIRST_PAGE = " + json.dumps(preview, ensure_ascii=False, separators=(",", ":"))
    (OUTPUT / "first-page.js").write_text(script + ";\n", encoding="utf-8", newline="\n")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("repo", type=Path, help="Local checkout of the official Stringers Git repository")
    parser.add_argument("--snapshot", type=Path, help="Directory holding saved PUBLIC_INDEXES responses")
    parser.add_argument("--date", required=True, help="Date the public indexes were retrieved, YYYY-MM-DD")
    parser.add_argument("--local-sources", action="store_true", help="Add original exports to the Git-ignored local library")
    args = parser.parse_args()
    if git_bytes(args.repo, "rev-parse", "HEAD").decode().strip() != REVISION:
        parser.error(f"Check out Stringers {REVISION} before running this importer")
    data = packages(args.snapshot)
    payloads = {"LICENSE.txt": git_bytes(args.repo, "show", f"{REVISION}:LICENSE")}
    entries = [*style_specs(data, payloads), *brand_specs(data, args.repo, payloads),
               *web_references(data), *tool_references(args.repo, payloads)]
    add_facts(entries, data)
    if len({entry["id"] for entry in entries}) != len(entries):
        raise ValueError("Duplicate catalog IDs")
    counts = Counter(entry["group"] for entry in entries)
    groups = [{"id": group, "label": label, "description": description, "count": counts[group],
               "sourceUrl": urljoin(SITE, url)} for group, label, description, url in GROUPS]
    source = {"revision": REVISION, "date": args.date, "repo": REPO, "license": "MIT",
              "licenseUrl": f"{REPO}/blob/{REVISION}/README.md#star-history--license",
              "bundle": "data/stringers-materials.zip"}
    payloads["来源说明.md"] = (
        f"# Stringers 素材来源\n\n检索日期：{args.date}。\n\n"
        f"品牌规范和工具来自 [Stringers 开源仓库]({REPO}/tree/{REVISION})，MIT 许可见 `LICENSE.txt`。"
        "品牌研究为独立分析，商标归各自权利人。\n\n"
        f"UI 色板和分类取自 [Stringers UI 风格]({SITE}styles/)，布局提示由本站撰写。"
        f"详情页按需加载 Stringers 提供的参考图、交互演示和录屏。公开素材包收录本站整理资料和开源文件。"
        f"原站内容使用范围见 [Stringers 条款]({SITE}terms.html)。\n"
    ).encode("utf-8")
    for file, content in payloads.items():
        destination = OUTPUT / file
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(content)
    with ZipFile(OUTPUT / "stringers-materials.zip", "w", compression=ZIP_DEFLATED, compresslevel=9) as archive:
        for name, content in sorted(payloads.items()):
            archive.writestr(ZipInfo(name), content, compress_type=ZIP_DEFLATED, compresslevel=9)
    write_first_page(groups, entries)
    entries_lines = ",\n".join(json.dumps(entry, ensure_ascii=False, separators=(",", ":")) for entry in entries)
    header = json.dumps({"source": source, "groups": groups}, ensure_ascii=False, separators=(",", ":"))
    output = f"window.STRINGERS_CATALOG = {header[:-1]},\n\"entries\":[\n{entries_lines}\n]}};\n"
    (OUTPUT / "catalog.js").write_text(output, encoding="utf-8", newline="\n")
    print(f"{len(entries)} catalog entries, {sum(entry['kind'] == 'local' for entry in entries)} local files")
    print(dict(counts))
    if args.local_sources:
        write_local_sources(entries, data)


if __name__ == "__main__":
    main()
