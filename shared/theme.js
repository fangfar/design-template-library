const root = document.documentElement;
const themeKey = root.dataset.themeKey;
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
let theme;

try {
  theme = localStorage.getItem(themeKey);
} catch {
  // Local file previews may run with storage disabled.
}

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
document.addEventListener("DOMContentLoaded", () => {
  applyTheme();
  document.querySelector("[data-theme-toggle]").addEventListener("click", () => {
    theme = root.dataset.theme === "dark" ? "light" : "dark";
    applyTheme();
    try {
      localStorage.setItem(themeKey, theme);
    } catch {
      // The theme stays active for the current page.
    }
  });
});
