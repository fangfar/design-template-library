"""Summarize the practical specifications in the public Stringers indexes."""

import csv
import json
import re


TYPE_ROLES = (
    ("标题", ("page-title", "screen-title", "title", "headline", "display")),
    ("正文", ("body", "copy", "paragraph", "lede", "prompt", "transcript-reply")),
    ("数字", ("figure", "hero-figure", "value", "metric", "number")),
    ("辅助文字", ("caption", "meta", "label", "aside")),
)

SPACING_ROLES = (
    ("页面边距", ("page-margin", "margin", "text-margin", "cover-margin")),
    ("区块间距", ("section-gap", "panel-gap", "prompt-gap")),
    ("卡片间距", ("card-gap", "tile-gap", "grid-gap", "row-gap")),
    ("卡片内边距", ("card-padding", "tile-padding", "panel-padding", "panel-pad")),
    ("按钮高度", ("button-height", "cta-height", "capsule-button")),
)

RADIUS_ROLES = (
    ("卡片圆角", ("card", "tile", "panel", "hero-card")),
    ("按钮圆角", ("button", "cta", "icon-button", "key")),
    ("胶囊圆角", ("pill", "capsule", "full", "tab-capsule")),
)

AD_FORMATS = {
    "A_faceless_screen": "无露脸的屏幕演示",
    "B_light_pov": "第一视角情境",
    "C_ugc_talking": "口播",
}

SIZE = r"\d+(?:\.\d+)?(?:\s*[–-]\s*\d+(?:\.\d+)?)?(?:px|pt|rem|em)?"


def section(title, rows):
    return {
        "title": title,
        "rows": [{"label": label, "value": value} for label, value in rows if value],
    }


def front_sections(markdown):
    head, separator, body = markdown.lstrip("\ufeff \r\n").partition("\n")
    if not separator or head.rstrip() != "---":
        return {}
    front = re.split(r"^---\s*$", body, maxsplit=1, flags=re.MULTILINE)[0]
    fields = {}
    for block in re.finditer(r"^([a-z]+):[^\S\n]*\r?\n((?:[^\S\n]+\S[^\n]*\n?)*)", front, re.MULTILINE):
        fields[block[1]] = dict(re.findall(r"^  ([\w-]+):\s*([^\r\n]+)", block[2], re.MULTILINE))
    return fields


def font_value(value):
    if not value.startswith("{") or "fontSize:" not in value:
        return ""
    pair = r"(fontFamily|fontSize|fontWeight):\s*(\"[^\"]*\"|'[^']*'|[^,}]+)"
    fields = {key: value.strip(" \"'") for key, value in re.findall(pair, value)}
    size = fields.get("fontSize", "")
    if not re.fullmatch(SIZE, size):
        return ""
    family = fields.get("fontFamily", "")
    weight = fields.get("fontWeight", "")
    return " · ".join(part for part in (family[:60], size, f"字重 {weight}" if weight.isdecimal() else "") if part)


def role_rows(values, roles):
    return [(label, next((values[key] for key in keys if values.get(key)), "")) for label, keys in roles]


def dimensions(values, roles, fallback):
    sizes = {key: value for key, value in values.items() if re.fullmatch(SIZE, value)}
    rows = role_rows(sizes, roles)
    if any(value for _, value in rows):
        return rows
    return [(fallback, " / ".join(list(dict.fromkeys(sizes.values()))[:5]))]


def typography_table(markdown):
    match = re.search(r"^## (?:\d+\. )?Typography[^\n]*\n(.*?)(?=^## |\Z)", markdown, re.M | re.S | re.I)
    if not match:
        return {}
    headers = []
    values = {}
    for line in match[1].splitlines():
        if not line.lstrip().startswith("|"):
            continue
        cells = [cell.strip().strip("`*") for cell in line.strip().strip("|").split("|")]
        if cells[0].lower() == "role":
            headers = [cell.lower() for cell in cells]
            continue
        row = dict(zip(headers, cells))
        size_cell = row.get("size", row.get("size · weight", ""))
        size, _, combined_weight = size_cell.partition(" · ")
        if not re.fullmatch(SIZE, size):
            continue
        font = row.get("font", row.get("face", ""))
        weight = row.get("weight", combined_weight)
        value = " · ".join(part for part in (
            font if re.fullmatch(r"[\w .-]{1,45}", font) else "",
            size,
            f"字重 {weight}" if re.fullmatch(r"\d+|[A-Za-z -]{1,16}", weight) else "",
        ) if part)
        values[row["role"].lower()] = value
    return values


def typography_rows(markdown, values):
    rows = role_rows(values, TYPE_ROLES)
    if any(value for _, value in rows):
        return rows
    if not any(values.values()):
        values = typography_table(markdown)
        patterns = (
            ("标题", r"\b(title|headline|display)\b"),
            ("正文", r"\b(body|paragraph)\b"),
            ("数字", r"\b(figure|numeral|number)\b"),
            ("辅助文字", r"\b(caption|meta|label)\b"),
        )
        rows = [(label, next((value for role, value in values.items() if re.search(pattern, role)), ""))
                for label, pattern in patterns]
        if any(value for _, value in rows):
            return rows
    alternatives = dict.fromkeys(value for value in values.values() if value)
    return [("规范字号示例", " / ".join(list(alternatives)[:3]))]


def style_sections(style, categories):
    markdown = style.get("design_md", "")
    fields = front_sections(markdown)
    type_values = {key: font_value(value) for key, value in fields.get("typography", {}).items()}
    overview = [
        ("视觉类别", "、".join(categories[key] for key in style.get("app_types", []) if key in categories)),
        ("参考画面", amount(len(style.get("scenes", [])), " 个")),
    ]
    layout = dimensions(fields.get("spacing", {}), SPACING_ROLES, "间距示例")
    layout.extend(dimensions(fields.get("rounded", {}), RADIUS_ROLES, "圆角示例"))
    return [section("风格概览", overview), section("排版参数", typography_rows(markdown, type_values)),
            section("间距与圆角", layout)]


def amount(value, unit):
    return f"{float(value):g}{unit}" if value and re.fullmatch(r"[0-9]+(?:\.[0-9]+)?", str(value)) else ""


def motion_sections(motion):
    rows = [("动效类型", motion.get("category_zh")), ("原站可用预览", "交互演示" if motion.get("play") else "录屏")]
    for label, name in (("SwiftUI", "swiftui"), ("Expo", "expo")):
        stack = motion.get(name) or {}
        if not stack.get("code"):
            continue
        tags = [tag for tag in stack.get("tags", []) if tag != label]
        details = [amount(stack.get("lines"), " 行"), *tags[:5]]
        rows.append((label, " · ".join(filter(None, details)) or "有源码"))
    return [section("动效与技术栈", rows)]


def add_facts(entries, data):
    styles = json.loads(data["style-catalog"])
    categories = {item["slug"]: item["zh"] for item in styles["app_types"]}
    facts = {f"styles-{item['slug']}": style_sections(item, categories) for item in styles["styles"]}
    for item in json.loads(data["motion-catalog"])["items"]:
        facts[f"motion-{item['slug']}"] = motion_sections(item)
    for item in csv.DictReader(data["flow-index"].splitlines(), delimiter="\t"):
        facts[f"flows-{item['slug']}"] = [section("流程概览", [("收录画面", amount(item["screens"], " 张"))])]
    ads = json.loads(data["ads-index"])
    for item in ads["ads"]:
        facts[f"ads-{item['id']}"] = [section("视频信息", [
            ("广告形式", AD_FORMATS.get(item.get("tier"))),
            ("时长", amount(item.get("dur"), " 秒")),
        ])]
    for item in ads["plays"]:
        facts[f"ads-{item['id']}"] = [section("参考案例", [("关联视频", amount(len(item.get("ad_ids", [])), " 条"))])]
    aso = json.loads(data["aso-index"])
    for item in aso["apps"]:
        facts[f"aso-{item['id']}"] = [section("商店页信息", [
            ("开发者", item.get("dev")),
            ("收录截图", amount(item.get("scnt"), " 张")),
        ])]
    for item in aso["patterns"]:
        facts[f"aso-{item['id']}"] = [section("参考案例", [("关联商店页", amount(len(item.get("app_ids", [])), " 个"))])]
    for entry in entries:
        sections = [item for item in facts.get(entry["id"], []) if item["rows"]]
        if sections:
            entry["facts"] = sections
