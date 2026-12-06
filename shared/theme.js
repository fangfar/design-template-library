const root = document.documentElement;
const themeKey = root.dataset.themeKey;
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const embedded = window.parent !== window;
const previewOrigin = window.origin;
const parentOrigin = previewOrigin === "null" ? "*" : previewOrigin;
const previewTheme = new URLSearchParams(location.search).get("preview-theme");
let theme;

try {
  theme = localStorage.getItem(themeKey);
} catch {
  // Local file previews may run with storage disabled.
}
if (previewTheme === "light" || previewTheme === "dark") theme = previewTheme;

function applyTheme() {
  const dark = theme === "dark" || (theme !== "light" && systemTheme.matches);
  root.dataset.theme = dark ? "dark" : "light";
  const button = document.querySelector("[data-theme-toggle]");
  if (button) {
    const label = dark ? "切换到浅色" : "切换到深色";
    button.setAttribute("aria-label", label);
    button.title = label;
  }
}

applyTheme();
systemTheme.addEventListener("change", applyTheme);
if (embedded) {
  window.addEventListener("message", event => {
    if (event.source !== window.parent || event.origin !== previewOrigin || event.data?.type !== "library-preview-theme") return;
    if (event.data.theme !== "light" && event.data.theme !== "dark") return;
    theme = event.data.theme;
    applyTheme();
  });
}
document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  if (embedded) window.parent.postMessage({ type: "library-preview-ready", path: location.pathname, search: location.search }, parentOrigin);
  document.querySelector("[data-theme-toggle]").addEventListener("click", () => {
    theme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme();
    if (embedded) {
      window.parent.postMessage({ type: "library-preview-changed", theme }, parentOrigin);
      return;
    }
    try {
      localStorage.setItem(themeKey, theme);
    } catch {
      // The theme stays active for the current page.
    }
  });
});
