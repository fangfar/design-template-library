const palettes = {
  paper: {
    light: [["纸色", "#FAF6EF"], ["正文", "#3B3833"], ["次级文字", "#6A6155"]],
    dark: [["纸色", "#201F1C"], ["正文", "#E5DFD4"], ["次级文字", "#B5AB9C"]]
  },
  native: {
    light: [["窗口", "#F3F4F5"], ["面板", "#FFFFFF"], ["选中标识", "#EE70AB"]],
    dark: [["窗口", "#121416"], ["面板", "#202428"], ["选中标识", "#EE70AB"]]
  }
};
const templates = {
  personal: { title: "个人主页", description: "暖纸配色和衬线标题，适合个人介绍、作品和收藏。", path: "web/personal.html", palette: "paper" },
  product: { title: "软件官网", description: "用同一套暖纸风格组织软件介绍、功能和获取入口。", path: "web/product.html", palette: "paper" },
  utility: { title: "原生工具", description: "参考 Morrow 的灰白面板和粉色选中态。切换时间范围可查看演示数据。", path: "software/utility.html", palette: "native" },
  gallery: { title: "分组图库", description: "每组一张封面。可以筛选分类、展开组内素材或只看收藏。", path: "software/gallery.html", palette: "native" }
};
const frame = document.querySelector("#demo");
const frameSize = document.querySelector("#frame-size");
const stage = document.querySelector(".stage");
const openPreview = document.querySelector("#open-preview");
const navLinks = document.querySelectorAll(".template-group a");
const deviceButtons = document.querySelectorAll("[data-device]");
const themeButtons = document.querySelectorAll("[data-theme]");
const previewOrigin = window.origin;
let device = matchMedia("(max-width: 760px)").matches ? "mobile" : "desktop";
let theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
const versionButtons = document.querySelectorAll("[data-version]");
const changes = {
  personal: "首屏以不等宽两栏并排展示作者简介和精选作品。手机按简介、作品、收藏的顺序往下读。",
  product: "首屏就能切换演示日期、查看课程和勾选待办。切到另一天再回来，勾选状态会保留。",
  utility: "统计周期紧贴累计用量，整机实时网速另列。构成条同时标示每个应用的具体占比。",
  gallery: "用途和二级分类分层，组卡用首张素材做封面，并标出张数和展开入口。"
};
let version = new URLSearchParams(location.search).get("version") === "original" ? "original" : "refined";
let current = "";
let loadingSelection = false;

function previewUrl(template) {
  const url = new URL((version === "original" ? "../" : "") + template.path, location.href);
  url.searchParams.set("preview-theme", theme);
  return url;
}

function updateSize() {
  const available = stage.clientWidth;
  if (!available) return;
  const width = device === "mobile" ? Math.min(390, available) : Math.max(900, available);
  const height = device === "mobile" ? 670 : 700;
  const scale = Math.min(1, available / width);
  frameSize.style.setProperty("--viewport", `${width}px`);
  frameSize.style.setProperty("--viewport-height", `${height}px`);
  frameSize.style.setProperty("--width", `${width * scale}px`);
  frameSize.style.setProperty("--height", `${height * scale}px`);
  frameSize.style.setProperty("--scale", scale);
  for (const button of deviceButtons) button.setAttribute("aria-pressed", button.dataset.device === device);
}

function updateTheme() {
  for (const button of themeButtons) button.setAttribute("aria-pressed", button.dataset.theme === theme);
  const template = templates[current];
  openPreview.href = previewUrl(template);
  frame.contentWindow.postMessage({ type: "library-preview-theme", theme }, previewOrigin === "null" ? "*" : previewOrigin);
  const values = palettes[template.palette][theme].slice();
  if (version === "refined" && template.palette === "paper") values.push(["苔绿强调", theme === "dark" ? "#B6C79F" : "#465B41"]);
  const colors = values.map(([label, value]) => {
    const item = document.createElement("li");
    item.style.backgroundColor = value;
    item.title = `${label} ${value}`;
    item.setAttribute("aria-label", item.title);
    return item;
  });
  document.querySelector("#preview-palette").replaceChildren(...colors);
}

function choose(id, navigate = true) {
  if (current === id) return;
  const template = templates[id];
  current = id;
  document.querySelector("#preview-title").textContent = template.title;
  document.querySelector("#change-note").textContent = version === "refined" ? changes[id] : "这里显示本地原版，不会覆盖现有文件。";
  document.querySelector("#preview-description").textContent = template.description;
  frame.title = `${template.title}交互预览`;
  for (const link of navLinks) {
    if (link.hash === `#${id}`) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  if (navigate) {
    loadingSelection = true;
    frame.src = previewUrl(template);
  }
  updateTheme();
}

function readHash() {
  const id = location.hash.slice(1);
  choose(Object.hasOwn(templates, id) ? id : "personal");
}

window.addEventListener("message", event => {
  if (event.source !== frame.contentWindow || event.origin !== previewOrigin) return;
  const message = event.data;
  if (message?.type === "library-preview-ready") {
    const match = Object.entries(templates).find(([, item]) => previewUrl(item).pathname === message.path);
    if (!match || (loadingSelection && match[0] !== current)) return;
    loadingSelection = false;
    if (match[0] === current) {
      updateTheme();
    } else {
      history.replaceState(null, "", `#${match[0]}`);
      choose(match[0], false);
    }
    return;
  }
  if (message?.type === "library-preview-changed" && (message.theme === "light" || message.theme === "dark")) {
    theme = message.theme;
    updateTheme();
  }
});
window.addEventListener("hashchange", readHash);
for (const button of deviceButtons) {
  button.addEventListener("click", () => {
    device = button.dataset.device;
    updateSize();
  });
}
for (const button of themeButtons) {
  button.addEventListener("click", () => {
    theme = button.dataset.theme;
    updateTheme();
  });
}
function paintVersion() {
  for (const button of versionButtons) button.setAttribute("aria-pressed", button.dataset.version === version);
}
for (const button of versionButtons) {
  button.addEventListener("click", () => {
    if (version === button.dataset.version) return;
    version = button.dataset.version;
    paintVersion();
    const id = current;
    current = "";
    choose(id);
  });
}
paintVersion();
new ResizeObserver(updateSize).observe(stage);
readHash();
updateSize();
