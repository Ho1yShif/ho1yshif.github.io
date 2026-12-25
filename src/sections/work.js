import {
  byId,
  createImage,
  createLink,
  createLinkList,
  createToggleButtons,
  el,
  reducedMotion,
  setPressed,
} from "../dom.js";
import { createRow } from "../rows.js";
import { renderSql } from "../sql.js";
import { LINK_LABELS, getFeatured } from "../work-data.js";

const ROWS_BEFORE_SHOW_ALL = 8;

const workTable = {
  items: [],
  categories: [],
  rows: new Map(),
  filter: "all",
  showAll: false,

  visibleItems() {
    if (this.filter !== "all") return this.items.filter((item) => item.skill === this.filter);
    return this.showAll ? this.items : this.items.slice(0, ROWS_BEFORE_SHOW_ALL);
  },

  query() {
    if (this.filter === "all") return "select * from work";
    return `select highlight from work where skill = '${this.filter}'`;
  },

  render() {
    renderSql(byId("work-sql"), this.query());
    const visible = this.visibleItems();
    byId("work-rows").replaceChildren(...visible.map((item) => this.rows.get(item.id)));
    byId("work-show-all").hidden = this.filter !== "all" || visible.length === this.items.length;
    setPressed(byId("work-filters"), this.filter);
  },

  setFilter(filter, { animate = false } = {}) {
    if (filter !== "all" && !this.categories.some((category) => category.id === filter))
      filter = "all";
    this.filter = filter;
    if (animate && document.startViewTransition && !reducedMotion.matches)
      this.renderWithTransition();
    else this.render();
    byId("work-status").textContent = `${this.visibleItems().length} results shown`;
  },

  // Give each row a name, so the browser can move it from its old position to its new one.
  renderWithTransition() {
    const header = document.querySelector(".site-header");
    const setNames = (on) => {
      header.style.viewTransitionName = on ? "site-header" : "";
      for (const [id, row] of this.rows) row.style.viewTransitionName = on ? `work-${id}` : "";
    };
    setNames(true);
    const transition = document.startViewTransition(() => this.render());
    this.transition = transition;
    transition.ready.catch(() => {});
    transition.finished.finally(() => {
      if (this.transition === transition) setNames(false);
    });
  },

  // Make sure that a row is in the table. A filter can hide it.
  reveal(id) {
    if (!this.rows.has(id) || this.visibleItems().some((item) => item.id === id)) return;
    this.filter = "all";
    this.showAll = true;
    this.render();
  },
};

function createWorkRow(item) {
  const label = el(
    "span",
    { className: "work-line" },
    el("span", { className: "work-title" }, item.title),
    " ",
    el("span", { className: "work-organization" }, item.organization),
  );
  const links = item.links.map(({ type, url }) => ({ text: LINK_LABELS[type], url }));
  return createRow(`work/${item.id}`, label, [
    el("p", {}, item.description),
    item.image &&
      createImage(item.image, { sizes: "(max-width: 50em) 90vw, 26rem", deferred: true }),
    links.length > 0 && createLinkList(links),
  ]);
}

export function renderWork(items, categories) {
  byId("featured").replaceChildren(
    ...getFeatured(items).map((item) =>
      el(
        "article",
        { className: "card" },
        createImage(item.image, { sizes: "(max-width: 50em) 90vw, 524px" }),
        el("h3", {}, createLink({ text: item.title, url: item.links[0].url })),
        el("p", {}, item.summary),
      ),
    ),
  );

  workTable.items = items;
  workTable.categories = categories;
  workTable.rows = new Map(items.map((item) => [item.id, createWorkRow(item)]));

  const filters = byId("work-filters");
  filters.hidden = !categories.length;
  if (categories.length) {
    createToggleButtons(
      filters,
      [{ id: "all", label: "All" }, ...categories.map(({ id, name }) => ({ id, label: name }))],
      (id) => workTable.setFilter(id, { animate: true }),
    );
  }

  // Without categories there are no filters, so show all entries.
  workTable.showAll = !categories.length;
  const showAll = byId("work-show-all");
  showAll.textContent = `Show all ${items.length} results`;
  showAll.addEventListener("click", () => {
    workTable.showAll = true;
    workTable.render();
    workTable.rows.get(items[ROWS_BEFORE_SHOW_ALL].id).querySelector("button").focus();
  });
  workTable.render();
}

export function setWorkFilter(id) {
  workTable.setFilter(id);
}

export function revealWork(id) {
  workTable.reveal(id);
}
