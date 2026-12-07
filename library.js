(() => {
  const styles = window.STYLE_LIBRARY;
  const byId = new Map(styles.map(style => [style.id, style]));
  const roles = [
    ["paper", "页面背景"], ["surface", "组件面板"], ["ink", "正文"], ["muted", "次级信息"],
    ["line", "普通边界"], ["accent", "主操作"], ["onAccent", "主操作文字"], ["selected", "选中背景"],
    ["selectedInk", "选中文字"], ["focus", "键盘焦点"]
  ];
  const modes = ["demo", "typography", "components", "layout"];
  const el = id => document.getElementById(id);
  const cssName = role => "--spec-" + role.replace(/[A-Z]/g, letter => "-" + letter.toLowerCase());
  const pref = key => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  const remember = (key, value) => {
    try { localStorage.setItem(key, value); } catch {}
  };
  let saved;
  try { saved = new Set(JSON.parse(pref("ui-style-saved") || "[]")); } catch { saved = new Set(); }
  let tone = pref("ui-style-tone") === "dark" ? "dark" : "light";
  let size = matchMedia("(max-width: 680px)").matches ? "mobile" : "desktop";
  let family = "all";
  let onlySaved = false;
  let current;
  let mode;

  function make(tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (value) node.textContent = value;
    return node;
  }
  function styleNode(node, style) {
    for (const [role, color] of Object.entries(style.palette[tone])) node.style.setProperty(cssName(role), color);
    node.dataset.tone = tone;
    return node;
  }
  function markSaved(button, id) {
    button.setAttribute("aria-pressed", saved.has(id));
    button.textContent = saved.has(id) ? "已收藏" : "收藏";
  }
  function changeSaved(id) {
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    remember("ui-style-saved", JSON.stringify([...saved]));
  }
  function makeCard(style, index) {
    const card = make("article", "style-card");
    const link = make("a", "style-card-link");
    link.href = "#style/" + style.id + "/demo";
    link.setAttribute("aria-label", "打开" + style.name + "网站");
    const picture = make("picture", "site-preview");
    const previewPath = "previews/websites/" + style.id;
    const mobile = make("source");
    mobile.media = "(max-width: 590px)";
    mobile.srcset = previewPath + "-mobile-" + tone + ".webp";
    const image = make("img");
    image.src = previewPath + "-desktop-" + tone + ".webp";
    image.alt = "";
    image.width = 896;
    image.height = 560;
    image.loading = index < 3 ? "eager" : "lazy";
    image.decoding = "async";
    picture.append(mobile, image);
    const metadata = make("div", "card-meta");
    metadata.append(make("h3", "", style.name), make("p", "english", style.english), make("p", "card-summary", style.summary), make("span", "site-action", "试用网站"));
    link.append(picture, metadata);
    const actions = make("div", "card-actions");
    const guide = make("a", "card-guide", "风格说明");
    guide.href = "#style/" + style.id + "/typography";
    guide.setAttribute("aria-label", style.name + "的风格说明");
    const button = make("button", "card-save");
    button.type = "button";
    button.setAttribute("aria-label", "收藏" + style.name);
    markSaved(button, style.id);
    button.addEventListener("click", () => {
      changeSaved(style.id);
      markSaved(button, style.id);
      if (onlySaved) renderCatalog();
    });
    actions.append(guide, button);
    card.append(link, actions);
    return card;
  }
  function renderCatalog() {
    const words = el("search").value.toLocaleLowerCase().trim().split(/\s+/).filter(Boolean);
    const matching = styles.filter(style =>
      (family === "all" || style.family === family) &&
      (!onlySaved || saved.has(style.id)) &&
      words.every(word => [style.id, style.name, style.english, style.summary, style.treatment].join(" ").toLowerCase().includes(word))
    );
    el("cards").replaceChildren(...matching.map(makeCard));
    el("results").textContent = matching.length + " 种风格";
    el("empty").hidden = matching.length > 0;
  }
  function syncDemo(frame) {
    frame.contentWindow?.postMessage({ type: "template-site-theme", tone }, location.protocol === "file:" ? "*" : location.origin);
  }
  function renderSample(keepState = false) {
    const stage = el("sample-stage");
    if (mode === "demo") {
      if (keepState && stage.firstElementChild) syncDemo(stage.firstElementChild);
      else {
        const frame = make("iframe", "site-frame");
        frame.title = current.name + "网站演示";
        frame.addEventListener("load", () => syncDemo(frame));
        frame.src = "examples/" + current.id + ".html?embedded=1";
        stage.replaceChildren(frame);
      }
    } else if (keepState && stage.firstElementChild) styleNode(stage.firstElementChild, current);
    else stage.replaceChildren(styleNode(window.renderSpecimen(current, mode), current));
    stage.dataset.size = size;
    for (const button of document.querySelectorAll("button[data-size]")) {
      button.setAttribute("aria-pressed", button.dataset.size === size);
    }
    for (const link of el("modes").children) {
      link.href = "#style/" + current.id + "/" + link.dataset.mode;
      if (link.dataset.mode === mode) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    }
  }
  function renderPalette() {
    el("palette").replaceChildren(...roles.map(([role, label]) => {
      const color = current.palette[tone][role];
      const group = make("div", "color-role");
      const dot = make("i");
      dot.style.background = color;
      dot.setAttribute("aria-hidden", "true");
      const title = make("dt");
      title.append(dot, document.createTextNode(label));
      group.append(title, make("dd", "", color));
      return group;
    }));
  }
  function showDetail(style, nextMode) {
    const changedStyle = current?.id !== style.id;
    current = style;
    mode = nextMode;
    el("home").hidden = true;
    el("detail").hidden = false;
    el("detail-title").textContent = style.name;
    el("detail-summary").textContent = style.summary;
    el("demo-link").href = "examples/" + style.id + ".html";
    el("liquid-glass-link").hidden = style.id !== "glass";
    el("font").textContent = style.font;
    el("space").textContent = style.space;
    el("treatment").textContent = style.treatment;
    el("source").textContent = style.source[0];
    el("source").href = style.source[1];
    el("copy-status").textContent = "";
    el("copy-fallback").hidden = true;
    markSaved(el("save-detail"), style.id);
    document.title = style.name + " · UI 风格模板库";
    renderSample();
    renderPalette();
    if (changedStyle) {
      window.scrollTo(0, 0);
      el("detail-title").focus({ preventScroll: true });
    }
  }
  function route() {
    const [type, id, requested] = location.hash.slice(1).split("/");
    if (type === "style" && byId.has(id)) {
      showDetail(byId.get(id), modes.includes(requested) ? requested : "typography");
    } else {
      current = undefined;
      el("detail").hidden = true;
      el("home").hidden = false;
      el("catalog").hidden = type !== "catalog";
      document.title = "UI 风格模板库";
      renderCatalog();
      if (type === "catalog") el("catalog").scrollIntoView();
    }
  }
  function cssText(style) {
    const block = name => Object.entries(style.palette[name]).map(([role, color]) => "  " + cssName(role) + ": " + color + ";").join("\n");
    return "/* " + style.name + " · " + style.english + " */\n"
      + ".style-" + style.id + " {\n" + block("light") + "\n}\n"
      + ".style-" + style.id + '[data-theme="dark"] {\n' + block("dark") + "\n}\n";
  }
  el("appearance").addEventListener("click", () => {
    tone = tone === "light" ? "dark" : "light";
    remember("ui-style-tone", tone);
    document.documentElement.dataset.tone = tone;
    el("appearance").setAttribute("aria-pressed", tone === "dark");
    if (current) { renderSample(true); renderPalette(); }
    else renderCatalog();
  });
  el("search").addEventListener("input", renderCatalog);
  for (const button of document.querySelectorAll("[data-category]")) {
    button.addEventListener("click", () => {
      family = button.dataset.category;
      for (const option of document.querySelectorAll("[data-category]")) option.setAttribute("aria-pressed", option === button);
      renderCatalog();
    });
  }
  el("saved-filter").addEventListener("click", event => {
    onlySaved = !onlySaved;
    event.currentTarget.setAttribute("aria-pressed", onlySaved);
    renderCatalog();
  });
  el("save-detail").addEventListener("click", event => {
    changeSaved(current.id);
    markSaved(event.currentTarget, current.id);
  });
  for (const button of document.querySelectorAll("button[data-size]")) {
    button.addEventListener("click", () => { size = button.dataset.size; renderSample(true); });
  }
  el("copy-css").addEventListener("click", async () => {
    const style = current;
    const content = cssText(style);
    try {
      await navigator.clipboard.writeText(content);
      if (current === style) el("copy-status").textContent = "已复制";
    } catch {
      if (current !== style) return;
      const field = el("copy-fallback").querySelector("textarea");
      el("copy-fallback").hidden = false;
      field.value = content;
      field.select();
    }
  });
  el("download-css").addEventListener("click", () => {
    const url = URL.createObjectURL(new Blob([cssText(current)], { type: "text/css;charset=utf-8" }));
    const link = make("a");
    link.href = url;
    link.download = current.id + "-palette.css";
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  document.documentElement.dataset.tone = tone;
  el("appearance").setAttribute("aria-pressed", tone === "dark");
  window.addEventListener("hashchange", route);
  route();
})();
