const styles = window.STYLE_LIBRARY;
const styleById = new Map(styles.map(style => [style.id, style]));
const catalog = document.querySelector("#catalog");
const detail = document.querySelector("#detail");
const detailTitle = document.querySelector("#detail-title");
const examplesList = document.querySelector("#examples-list");
const exampleTitle = document.querySelector("#example-title");
const exampleDescription = document.querySelector("#example-description");
const search = document.querySelector("#search");
const cards = document.querySelector("#cards");
const empty = document.querySelector("#empty");
const resultCount = document.querySelector("#results");
const frame = document.querySelector("#demo");
const frameSize = document.querySelector("#frame-size");
const stage = document.querySelector("#stage");
const openPreview = document.querySelector("#open-preview");
const copyStatus = document.querySelector("#copy-status");
const copyFallback = document.querySelector("#copy-fallback");
const categoryButtons = document.querySelectorAll("[data-category]");
const deviceButtons = document.querySelectorAll("[data-device]");
const themeButtons = document.querySelectorAll("[data-theme]");
const origin = window.origin;

let category = "all";
let device = matchMedia("(max-width: 700px)").matches ? "mobile" : "desktop";
let theme = matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
let current;
let currentExample;
let pendingDemo = false;

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function listItem(value) {
  return element("li", "", value);
}

function makeCard(style) {
  const link = element("a", "card");
  link.href = "#style/" + style.id;
  const media = element("span", "card-media");
  media.style.setProperty("--matte", style.palette[0]);
  const image = element("img");
  image.src = "previews/styles/" + style.preview + ".webp";
  image.alt = "";
  image.loading = "lazy";
  image.width = 810;
  image.height = 450;
  media.append(image);

  const body = element("div", "card-body");
  const title = element("h3", "", style.name);
  title.id = "card-" + style.id;
  link.setAttribute("aria-labelledby", title.id);
  const arrow = element("span", "card-arrow", "↗");
  arrow.setAttribute("aria-hidden", "true");
  const meta = element("div", "card-meta");
  const tags = element("ul", "tags");
  tags.append(...style.tags.slice(0, 2).map(listItem));
  const palette = element("ul", "swatches");
  palette.setAttribute("aria-hidden", "true");
  for (const color of style.palette) {
    const swatch = listItem("");
    swatch.style.backgroundColor = color;
    palette.append(swatch);
  }
  const count = element("span", "case-count", style.examples.length + " 个演示");
  meta.append(tags, count, palette);
  body.append(title, arrow, element("p", "english", style.english), element("p", "card-description", style.description), meta);
  link.append(media, body);
  return link;
}

for (const style of styles) cards.append(makeCard(style));

function filterCards() {
  const words = search.value.trim().toLowerCase().split(/\s+/u).filter(Boolean);
  let count = 0;
  let exampleCount = 0;
  for (const [index, style] of styles.entries()) {
    const exampleNames = style.examples.map(example => example.name);
    const keywords = [style.id, style.name, style.english, style.description, ...style.tags, ...exampleNames].join(" ").toLowerCase();
    const match = (category === "all" || style.category === category) && words.every(word => keywords.includes(word));
    cards.children[index].hidden = !match;
    if (match) {
      count += 1;
      exampleCount += style.examples.length;
    }
  }
  resultCount.textContent = count + " 种风格 · " + exampleCount + " 个演示";
  empty.hidden = count !== 0;
  for (const button of categoryButtons) button.setAttribute("aria-pressed", button.dataset.category === category);
}

function demoUrl(example) {
  const url = new URL(example.demo, location.href);
  url.searchParams.set("preview-theme", theme);
  return url;
}

function demoKey(path, search) {
  const params = new URLSearchParams(search);
  params.delete("preview-theme");
  params.sort();
  return path + "?" + params.toString();
}

const demosByLocation = new Map(styles.flatMap(style => style.examples.map(example => {
  const url = demoUrl(example);
  return [demoKey(url.pathname, url.search), { style, example }];
})));

function exampleHash(style, example) {
  return "#style/" + style.id + (example.id === "default" ? "" : "/" + example.id);
}

function exampleLink(style, example) {
  const link = element("a", "example-link");
  link.href = exampleHash(style, example);
  link.dataset.example = example.id;
  const image = element("img");
  image.src = example.id === "default"
    ? "previews/styles/" + style.preview + ".webp"
    : "previews/examples/" + style.id + "-" + example.id + ".webp";
  image.alt = "";
  image.width = 810;
  image.height = 450;
  link.append(image, element("span", "", example.name));
  return link;
}

function updateSize() {
  const available = stage.clientWidth;
  if (!available) return;
  const width = device === "mobile" ? Math.min(390, available) : Math.max(960, available);
  const height = device === "mobile" ? 650 : 620;
  const scale = Math.min(1, available / width);
  frameSize.style.setProperty("--viewport", width + "px");
  frameSize.style.setProperty("--viewport-height", height + "px");
  frameSize.style.setProperty("--width", width * scale + "px");
  frameSize.style.setProperty("--height", height * scale + "px");
  frameSize.style.setProperty("--scale", scale);
  for (const button of deviceButtons) button.setAttribute("aria-pressed", button.dataset.device === device);
}

function updateTheme() {
  if (!currentExample) return;
  for (const button of themeButtons) button.setAttribute("aria-pressed", button.dataset.theme === theme);
  openPreview.href = demoUrl(currentExample);
  frame.contentWindow.postMessage({ type: "library-preview-theme", theme }, origin === "null" ? "*" : origin);
}

function selectExample(example, navigate) {
  currentExample = example;
  exampleTitle.textContent = example.name;
  exampleDescription.textContent = example.description;
  for (const link of examplesList.children) {
    if (link.dataset.example === example.id) link.setAttribute("aria-current", "true");
    else link.removeAttribute("aria-current");
  }
  frame.title = current.name + " · " + example.name;
  if (navigate) {
    pendingDemo = true;
    frame.src = demoUrl(example);
  }
  updateSize();
  updateTheme();
}

function showDetail(style, example, navigate = true) {
  current = style;
  catalog.hidden = true;
  detail.hidden = false;
  detailTitle.textContent = style.name;
  document.title = style.name + " · 风格模板库";
  document.querySelector("#detail-english").textContent = style.english;
  document.querySelector("#detail-description").textContent = style.description;
  document.querySelector("#detail-tags").replaceChildren(...style.tags.map(listItem));
  document.querySelector("#detail-rules").replaceChildren(...style.rules.map(listItem));
  document.querySelector("#detail-palette").replaceChildren(...style.palette.map(color => {
    const item = listItem("");
    const chip = element("span");
    chip.style.backgroundColor = color;
    item.append(chip, element("code", "", color));
    return item;
  }));
  document.querySelector("#detail-sources").replaceChildren(...style.refs.map(ref => {
    const item = listItem("");
    const link = element("a", "", ref.name);
    link.href = ref.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    item.append(link);
    return item;
  }));
  examplesList.replaceChildren(...style.examples.map(item => exampleLink(style, item)));
  selectExample(example, navigate);
  if (navigate) {
    window.scrollTo(0, 0);
    detailTitle.focus({ preventScroll: true });
  }
  copyStatus.textContent = "";
  copyFallback.hidden = true;
}

function route() {
  const hash = location.hash.slice(1);
  const [id, exampleId] = hash === "personal" ? ["editorial"] : hash.replace(/^style\//u, "").split("/");
  const style = styleById.get(id);
  if (style) {
    const example = style.examples.find(item => item.id === exampleId) ?? style.examples[0];
    if (style !== current) showDetail(style, example);
    else if (example !== currentExample) selectExample(example, true);
    return;
  }
  const previous = current;
  current = undefined;
  currentExample = undefined;
  detail.hidden = true;
  catalog.hidden = false;
  if (previous) frame.removeAttribute("src");
  document.title = "风格模板库";
  if (hash === "styles") {
    document.querySelector("#styles").scrollIntoView();
    const previousCard = previous && document.querySelector("#card-" + previous.id)?.closest("a");
    if (previousCard && !previousCard.hidden) previousCard.focus({ preventScroll: true });
  }
}

function isLoadedDemo(key) {
  if (origin === "null") return !pendingDemo;
  try {
    const { pathname, search } = frame.contentWindow.location;
    return demoKey(pathname, search) === key;
  } catch {
    return false;
  }
}

window.addEventListener("message", event => {
  if (!current || event.source !== frame.contentWindow || event.origin !== origin) return;
  const message = event.data;
  if (message?.type === "library-preview-ready") {
    const key = demoKey(message.path, message.search);
    const linked = demosByLocation.get(key);
    if (linked?.example === currentExample) {
      pendingDemo = false;
      updateTheme();
    } else if (linked && isLoadedDemo(key)) {
      pendingDemo = false;
      history.replaceState(null, "", exampleHash(linked.style, linked.example));
      if (linked.style === current) selectExample(linked.example, false);
      else showDetail(linked.style, linked.example, false);
    }
  } else if (!pendingDemo && message?.type === "library-preview-changed" && ["light", "dark"].includes(message.theme)) {
    theme = message.theme;
    updateTheme();
  }
});

document.querySelector("#copy").addEventListener("click", async () => {
  const style = current;
  const brief = [
    "# " + style.name + " · " + style.english,
    style.description,
    "适用场景：" + style.tags.join("、"),
    "参考色板：" + style.palette.join(" / "),
    ...style.rules.map(rule => "- " + rule)
  ].join("\n");
  try {
    await navigator.clipboard.writeText(brief);
    if (current === style) copyStatus.textContent = "设计规范已复制";
  } catch {
    if (current !== style) return;
    copyFallback.hidden = false;
    const field = copyFallback.querySelector("textarea");
    field.value = brief;
    field.focus();
    field.select();
  }
});

search.addEventListener("input", filterCards);
for (const button of categoryButtons) {
  button.addEventListener("click", () => {
    category = button.dataset.category;
    filterCards();
  });
}
document.querySelector("#clear").addEventListener("click", () => {
  search.value = "";
  category = "all";
  filterCards();
  search.focus();
});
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
frame.addEventListener("load", updateTheme);
new ResizeObserver(updateSize).observe(stage);
window.addEventListener("hashchange", route);
filterCards();
route();
