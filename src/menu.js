// The menu in the header on small screens.
import { byId } from "./dom.js";

// The same width as the wide-screen styles in styles.css.
const WIDE_SCREEN = "(min-width: 50.0625em)";

export function initializeMenu() {
  const button = byId("menu-button");
  const menu = byId("menu");
  const header = button.closest("header");

  const isOpen = () => button.getAttribute("aria-expanded") === "true";
  const setOpen = (open) => button.setAttribute("aria-expanded", String(open));

  button.addEventListener("click", () => setOpen(!isOpen()));
  menu.addEventListener("click", (event) => {
    if (event.target.closest("a")) setOpen(false);
  });
  // Safari on iOS does not send a click for a tap on plain content, so use "pointerdown".
  // "focusin" closes the menu when the Tab key moves the focus out of the header.
  for (const type of ["pointerdown", "focusin"]) {
    document.addEventListener(type, (event) => {
      if (!header.contains(event.target)) setOpen(false);
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !isOpen()) return;
    setOpen(false);
    button.focus();
  });
  matchMedia(WIDE_SCREEN).addEventListener("change", () => setOpen(false));
}
