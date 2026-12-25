// Dark and light themes. A script in the head of index.html sets the saved theme before the page shows.
import { byId } from "./dom.js";

const root = document.documentElement;

function setTheme(theme) {
  root.dataset.theme = theme;
  document.querySelector('meta[name="color-scheme"]').content = theme;
  document.querySelector('meta[name="theme-color"]').content = getComputedStyle(root)
    .getPropertyValue("--page")
    .trim();
  const other = theme === "light" ? "dark" : "light";
  byId("theme-toggle").setAttribute("aria-label", `Switch to ${other} mode`);
}

export function initializeTheme() {
  setTheme(root.dataset.theme === "light" ? "light" : "dark");
  byId("theme-toggle").addEventListener("click", () => {
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    setTheme(theme);
    try {
      localStorage.setItem("theme", theme);
    } catch {
      // When storage is blocked, the theme stays until the page reloads.
    }
  });
}
