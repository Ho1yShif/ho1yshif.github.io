// Links inside the page.
import { byId } from "./dom.js";
import { setRowOpen } from "./rows.js";
import { revealWork, setWorkFilter } from "./sections/work.js";

// Old section links open the work table with the matching filter.
const OLD_SECTION_FILTERS = {
  projects: "build",
  videos: "speak",
  appearances: "speak",
  writing: "write",
};

// Open the content for an address such as "#work/trender" or "#writing".
// Return false when the browser can handle the address without help.
function openAddress(hash, { behavior } = {}) {
  let id = hash.slice(1);
  let filter;
  if (Object.hasOwn(OLD_SECTION_FILTERS, id)) {
    filter = OLD_SECTION_FILTERS[id];
    id = "work";
  }
  if (filter) setWorkFilter(filter);

  const [section, item] = id.split("/");
  if (section === "work" && item) revealWork(item);
  const target = byId(id);
  if (!target || (!item && !filter)) return false;

  if (item && target.classList.contains("row")) {
    setRowOpen(target, true);
    target.querySelector(".row-button").focus({ preventScroll: true });
  }
  // The filters are below the featured work, so scroll to them to show the filtered table.
  const filters = byId("work-filters");
  (filter && !filters.hidden ? filters : target).scrollIntoView({ behavior });
  return true;
}

export function initializeLinks() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!openAddress(link.hash)) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
  });
  window.addEventListener("hashchange", () => openAddress(location.hash));

  // The browser looked for the address before the content existed, so look again.
  if (location.hash && !openAddress(location.hash, { behavior: "instant" })) {
    byId(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }
}
