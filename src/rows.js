// Rows that open in place.
import { el } from "./dom.js";

// Create a row. Its id is also its link, such as "work/trender".
export function createRow(id, label, content) {
  const panelId = `${id}/content`;
  const button = el(
    "button",
    { type: "button", className: "row-button", "aria-controls": panelId },
    label,
  );
  const row = el(
    "div",
    { className: "row", id },
    el("h3", {}, button),
    el(
      "div",
      { className: "row-panel", id: panelId },
      el("div", { className: "row-clip" }, el("div", { className: "row-content" }, content)),
    ),
  );
  setRowOpen(row, false);
  button.addEventListener("click", () => {
    const open = !row.classList.contains("is-open");
    setRowOpen(row, open);
    const section = id.split("/")[0];
    if (open) history.replaceState(null, "", `#${id}`);
    else if (location.hash === `#${id}`) history.replaceState(null, "", `#${section}`);
  });
  return row;
}

export function setRowOpen(row, open) {
  row.classList.toggle("is-open", open);
  row.querySelector(".row-button").setAttribute("aria-expanded", String(open));
  // Load the images of a row when it opens for the first time.
  if (open) {
    for (const image of row.querySelectorAll("img[data-src]")) {
      image.srcset = image.dataset.srcset;
      image.src = image.dataset.src;
      image.removeAttribute("data-src");
    }
  }
}
