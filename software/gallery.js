const roleButtons = document.querySelectorAll("[data-role]");
const sections = document.querySelector("#sections");
const groups = [...document.querySelectorAll("[data-group]")];
const favorites = document.querySelector("#favorites");
const empty = document.querySelector(".empty");
let role = "portrait";
let section = "";

function showGroups() {
  const onlyFavorites = favorites.getAttribute("aria-pressed") === "true";
  for (const group of groups) {
    const saved = group.querySelector(".favorite").getAttribute("aria-pressed") === "true";
    group.hidden = group.dataset.group !== role ||
      (section !== "" && group.dataset.section !== section) || (onlyFavorites && !saved);
  }
  empty.hidden = groups.some(group => !group.hidden);
}

function showSections() {
  const visibleSections = new Set(groups.filter(group => group.dataset.group === role).map(group => group.dataset.section));
  const buttons = ["", ...visibleSections].map(value => {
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
  });
  sections.replaceChildren(...buttons);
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

for (const group of groups) {
  const favorite = group.querySelector(".favorite");
  favorite.addEventListener("click", () => {
    const saved = favorite.getAttribute("aria-pressed") === "true";
    favorite.setAttribute("aria-pressed", !saved);
    showGroups();
    if (group.hidden) favorites.focus();
  });
  const angles = group.querySelectorAll("[data-angle]");
  for (const button of angles) {
    button.addEventListener("click", () => {
      for (const angle of angles) angle.setAttribute("aria-pressed", angle === button);
      group.querySelector(".cover").dataset.view = button === angles[0] ? "cover" : "other";
    });
  }
  group.addEventListener("toggle", () => {
    if (!group.open) angles[0].click();
  });
}

favorites.addEventListener("click", () => {
  favorites.setAttribute("aria-pressed", favorites.getAttribute("aria-pressed") !== "true");
  showGroups();
});
showSections();
showGroups();
