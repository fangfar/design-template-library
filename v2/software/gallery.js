const roleButtons = document.querySelectorAll("[data-role]");
const sections = document.querySelector("#sections");
const groups = [...document.querySelectorAll("[data-group]")];
const favorites = document.querySelector("#favorites");
const empty = document.querySelector(".empty");
const count = document.querySelector("#visible-groups");
const category = document.querySelector("#visible-category");
const storageKey = "template-gallery-favorites-v2";
let role = document.querySelector('[data-role][aria-pressed="true"]').dataset.role;
let section = "";
let savedIds = new Set();
try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || "[]");
  if (Array.isArray(stored)) savedIds = new Set(stored);
} catch {
  // Browsers that block local file storage still support current-session favorites.
}

function showGroups() {
  const onlyFavorites = favorites.getAttribute("aria-pressed") === "true";
  for (const group of groups) {
    group.hidden = group.dataset.group !== role ||
      (section !== "" && group.dataset.section !== section) || (onlyFavorites && !savedIds.has(group.dataset.id));
    if (group.hidden) group.open = false;
  }
  const visible = groups.filter(group => !group.hidden).length;
  const roleLabel = [...roleButtons].find(button => button.dataset.role === role).textContent;
  category.textContent = section ? roleLabel + " / " + section : roleLabel + "素材";
  count.textContent = visible + " 组";
  empty.hidden = visible > 0;
}

function showSections() {
  const labels = new Set(groups.filter(group => group.dataset.group === role).map(group => group.dataset.section));
  sections.replaceChildren(...["", ...labels].map(value => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = value || "全部";
    button.setAttribute("aria-pressed", value === section);
    button.addEventListener("click", () => {
      section = value;
      for (const item of sections.children) item.setAttribute("aria-pressed", item === button);
      showGroups();
    });
    return button;
  }));
}

for (const button of roleButtons) {
  button.addEventListener("click", () => {
    role = button.dataset.role;
    section = "";
    for (const item of roleButtons) item.setAttribute("aria-pressed", item === button);
    showSections();
    showGroups();
  });
}

function portraitArtwork(group, alternate) {
  const style = group.style;
  const scene = style.getPropertyValue("--scene").trim();
  const subject = style.getPropertyValue("--subject").trim();
  const shadow = style.getPropertyValue("--shadow").trim();
  const x = alternate ? 214 : 170;
  const silhouette = alternate
    ? `<path d="M${x - 18} 145c-21-5-36-24-32-50 5-26 28-44 52-42 20 2 32 18 32 38l10 16-11 7c-1 18-13 27-35 27l-3 18z" fill="${subject}"/>`
    : `<ellipse cx="${x}" cy="111" rx="41" ry="54" fill="${subject}"/>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="520" viewBox="0 0 360 260"><rect width="360" height="260" fill="${scene}"/><path d="M0 185L278 30l82 63v167H0z" fill="${shadow}" opacity=".42"/><circle cx="278" cy="68" r="46" fill="${subject}" opacity=".26"/><path d="M${x-85} 245q8-70 67-79h36q58 15 67 79z" fill="${shadow}"/>${silhouette}<path d="M${x-125} 245h250" stroke="${subject}" stroke-opacity=".55"/></svg>`;
}

function renderPreview(group, button, alternate) {
  const svg = group.artwork ? group.artwork(alternate) : portraitArtwork(group, alternate);
  const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  const label = group.querySelector(".group-title").textContent + " · " + button.dataset.angle;
  const image = group.querySelector(".group-preview img");
  image.src = url;
  image.alt = label + "（示意图）";
  group.querySelector(".preview-angle").textContent = label;
  const save = group.querySelector(".group-preview a");
  save.href = url;
  save.download = group.dataset.id + "-" + (alternate ? "02" : "01") + ".svg";
  return url;
}

for (const group of groups) {
  const favorite = group.querySelector(".favorite");
  function paintFavorite() {
    const saved = savedIds.has(group.dataset.id);
    favorite.setAttribute("aria-pressed", saved);
    favorite.textContent = saved ? "已收藏" : "收藏";
  }
  paintFavorite();
  favorite.addEventListener("click", () => {
    const key = group.dataset.id;
    if (savedIds.has(key)) savedIds.delete(key);
    else savedIds.add(key);
    try { localStorage.setItem(storageKey, JSON.stringify([...savedIds])); } catch {}
    paintFavorite();
    showGroups();
    if (group.hidden) favorites.focus();
  });
  const angles = [...group.querySelectorAll("[data-angle]")];
  angles.forEach((button, index) => button.addEventListener("click", () => {
    for (const angle of angles) angle.setAttribute("aria-pressed", angle === button);
    renderPreview(group, button, index !== 0);
  }));
  const cover = renderPreview(group, angles[0], false);
  group.querySelector(".cover").style.backgroundImage = 'url("' + cover + '")';
}

favorites.addEventListener("click", () => {
  favorites.setAttribute("aria-pressed", favorites.getAttribute("aria-pressed") !== "true");
  showGroups();
});
showSections();
showGroups();
