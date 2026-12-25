// Renders the page from data.js and the files in content/.
const { parseExperience, parseWorkCategories, addSkills, parseInline, barPosition } = ContentParser;

const ROWS_BEFORE_SHOW_ALL = 8;

// Old section links open the work table with the matching filter.
const OLD_SECTION_FILTERS = { projects: "build", videos: "speak", appearances: "speak", writing: "write" };

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const byId = (id) => document.getElementById(id);

// ===== Elements =====

// Create an element. Strings in children become text, and empty children are skipped.
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [name, value] of Object.entries(props)) {
    if (name in node) node[name] = value;
    else node.setAttribute(name, value);
  }
  node.append(...children.flat().filter(Boolean));
  return node;
}

// A link inside the page can have a filter for the work table.
function createLink({ text, url, filter }, className = "") {
  const link = el("a", { href: url, className }, text);
  if (/^https?:/.test(url)) {
    link.target = "_blank";
    link.rel = "noopener";
  }
  if (filter) link.dataset.filter = filter;
  return link;
}

function renderInline(text) {
  return parseInline(text).map((part) => (part.url ? createLink(part) : part.text));
}

function createImage(image, props) {
  const file = (width) => `assets/images/work/${image.name}-${width}.webp`;
  return el("img", {
    loading: "lazy",
    alt: "",
    width: image.width,
    height: image.height,
    srcset: `${file(480)} 480w, ${file(image.width)} ${image.width}w`,
    ...props,
    src: file(image.width),
  });
}

function countResults(count) {
  return `${count} ${count === 1 ? "result" : "results"} returned`;
}

// ===== SQL colors =====
const SQL_KEYWORDS = /^(select|from|where|and|order|by|desc|limit|is|not|null)$/;

// Split a query into parts, each with the class for its color.
function colorSql(sql) {
  let previous = "";
  return sql.match(/'[^']*'|\w+|\s+|[^\w\s']+/g).map((text) => {
    let className = "";
    if (text.startsWith("'")) className = "sql-string";
    else if (SQL_KEYWORDS.test(text)) className = "sql-keyword";
    else if (previous === "from") className = "sql-table";
    if (text.trim()) previous = text;
    return { text, className };
  });
}

function renderSql(code, sql) {
  code.replaceChildren(...colorSql(sql).map(({ text, className }) => el("span", { className }, text)));
}

// ===== Rows that open in place =====

// Create a row. Its id is also its link, such as "work/trender".
function createRow(id, label, content) {
  const panelId = `${id}/content`;
  const button = el("button", { type: "button", className: "row-button", "aria-controls": panelId }, label);
  const row = el(
    "div",
    { className: "row", id },
    el("h3", {}, button),
    el(
      "div",
      { className: "row-panel", id: panelId },
      el("div", { className: "row-clip" }, el("div", { className: "row-content" }, content))
    )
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

function setRowOpen(row, open) {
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

// ===== Work =====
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

  render() {
    const visible = this.visibleItems();
    byId("work-rows").replaceChildren(...visible.map((item) => this.rows.get(item.id)));
    byId("work-show-all").hidden = this.filter !== "all" || visible.length === this.items.length;
    for (const button of byId("work-filters").children) {
      button.setAttribute("aria-pressed", String(button.dataset.filter === this.filter));
    }
  },

  setFilter(filter, { animate = false } = {}) {
    if (filter !== "all" && !this.categories.some((category) => category.id === filter)) filter = "all";
    this.filter = filter;
    if (animate && document.startViewTransition && !reducedMotion.matches) this.renderWithTransition();
    else this.render();
    byId("work-status").textContent = `${this.visibleItems().length} entries shown`;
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
    el("span", { className: "work-organization" }, item.organization)
  );
  let image = null;
  if (item.image) {
    image = createImage(item.image, { sizes: "(max-width: 50em) 90vw, 26rem" });
    image.dataset.src = image.getAttribute("src");
    image.dataset.srcset = image.srcset;
    image.removeAttribute("src");
    image.removeAttribute("srcset");
  }
  const links = item.links.map(({ type, url }) => createLink({ text: LINK_LABELS[type], url }));
  return createRow(`work/${item.id}`, label, [
    el("p", {}, item.description),
    image,
    links.length > 0 && el("div", { className: "link-list" }, links),
  ]);
}

function renderWork(items, categories) {
  const featured = categories
    .map((category) => items.find((item) => item.featured && item.skill === category.id))
    .filter(Boolean);
  byId("featured").replaceChildren(
    ...(featured.length ? featured : items.filter((item) => item.featured)).map((item) =>
      el(
        "article",
        { className: "card" },
        createImage(item.image, { sizes: "(max-width: 50em) 90vw, 524px" }),
        el("h3", {}, createLink({ text: item.title, url: item.links[0].url })),
        el("p", {}, item.summary)
      )
    )
  );

  workTable.items = items;
  workTable.categories = categories;
  workTable.rows = new Map(items.map((item) => [item.id, createWorkRow(item)]));

  const filters = categories.length ? [{ id: "all", name: "All" }, ...categories] : [];
  byId("work-filters").hidden = !filters.length;
  byId("work-filters").replaceChildren(
    ...filters.map(({ id, name }) => {
      const button = el("button", { type: "button" }, name);
      button.dataset.filter = id;
      button.addEventListener("click", () => workTable.setFilter(id, { animate: true }));
      return button;
    })
  );

  // Without categories there are no filters, so show all entries.
  workTable.showAll = !categories.length;
  const showAll = byId("work-show-all");
  showAll.textContent = `Show all ${items.length} entries`;
  showAll.addEventListener("click", () => {
    workTable.showAll = true;
    workTable.render();
    workTable.rows.get(items[ROWS_BEFORE_SHOW_ALL].id).querySelector("button").focus();
  });
  workTable.render();
}

// ===== Experience =====
function createJobRow(job, work, firstYear, today) {
  const { left, width } = barPosition(job, firstYear, today);
  const bar = el("span", { className: job.to ? "bar" : "bar is-current" });
  bar.style.left = `min(${left}%, 100% - 8px)`;
  bar.style.width = `${width}%`;

  const label = el(
    "span",
    { className: "job" },
    el(
      "span",
      {},
      el("span", { className: "job-organization" }, job.organization),
      " ",
      el("span", { className: "job-role" }, job.role)
    ),
    " ",
    el("span", { className: "job-dates" }, job.dates),
    el("span", { className: "track", "aria-hidden": "true" }, bar)
  );

  const related = job.related
    .map((title) => work.find((item) => item.title === title))
    .filter(Boolean)
    .map((item) => createLink({ text: item.title, url: `#work/${item.id}` }));

  return createRow(`experience/${job.id}`, label, [
    job.results.length > 0 &&
      el("ul", { className: "results-list" }, job.results.map((result) => el("li", {}, renderInline(result)))),
    related.length > 0 &&
      el("div", { className: "link-list" }, el("span", { className: "link-list-label" }, "Related work:"), related),
  ]);
}

function renderExperience(jobs, work) {
  const container = byId("experience-rows");
  if (!jobs.length) {
    container.replaceChildren(
      el("p", {}, renderInline("See my work history on [LinkedIn](https://www.linkedin.com/in/shifra-williams/)."))
    );
    return;
  }

  const today = new Date();
  const firstYear = Math.min(...jobs.map((job) => job.from.year));
  const years = [];
  for (let year = firstYear; year <= today.getFullYear(); year += 1) {
    const { left } = barPosition({ from: { year, month: 1 }, to: null }, firstYear, today);
    const label = el("span", {}, String(year));
    label.style.left = `${left}%`;
    // A year that started recently has no space for its label.
    if (left < 94) years.push(label);
  }
  const yearWidth = barPosition({ from: { year: firstYear + 1, month: 1 }, to: null }, firstYear, today).left;
  container.style.setProperty("--year-width", `${yearWidth}%`);

  const rows = jobs.map((job) => createJobRow(job, work, firstYear, today));
  setRowOpen(rows[0], true);
  container.replaceChildren(
    el("div", { className: "axis", "aria-hidden": "true" }, el("div", { className: "axis-years" }, years)),
    ...rows
  );
}

// ===== About, FAQs, acknowledgements =====
function renderAbout(text) {
  const paragraphs = (text || "").split("\n").filter((line) => line.trim());
  byId("about-text").replaceChildren(...paragraphs.map((line) => el("p", {}, line.trim())));
  byId("skills").replaceChildren(
    ...SkillsData.map(({ category, tags }) => el("div", {}, el("dt", {}, category), el("dd", {}, tags.join(", "))))
  );
}

function renderFaqs() {
  const rows = FaqData.map((faq) => {
    const code = el("code");
    if (faq.sql) renderSql(code, faq.sql);
    return createRow(`faqs/${faq.id}`, el("span", { className: "faq-question" }, faq.question), [
      faq.sql && el("pre", { className: "sql" }, code),
      el("p", {}, renderInline(faq.answer)),
      faq.links && el("div", { className: "link-list" }, faq.links.map((link) => createLink(link))),
    ]);
  });
  setRowOpen(rows[0], true);
  byId("faq-rows").replaceChildren(...rows);
}

function renderAcknowledgements() {
  renderSql(byId("acknowledgements-sql"), "select name from acknowledgements");
  byId("acknowledgements-count").textContent = countResults(AcknowledgementsData.length);
  byId("acknowledgements-names").replaceChildren(
    ...AcknowledgementsData.map(({ name, url }) => el("li", {}, createLink({ text: name, url })))
  );
}

// ===== Questions on the first screen =====
const TYPING_MS = 500;
const FADE_OUT_MS = 120;
const PAUSE_MS = 100;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function renderAnswer(container, { results, next }) {
  container.replaceChildren(
    el("p", { className: "result-count" }, countResults(results.length)),
    el(
      "ul",
      { className: "results" },
      results.map(({ text, link }) => el("li", {}, text, text && link && ", ", link && createResultLink(link)))
    ),
    createLink(next, "next")
  );
}

// A current role can have no link in experience.md.
function createResultLink(link) {
  return link.url ? createLink(link) : link.text;
}

function renderQuestions(db) {
  // An answer is empty when its content file did not load. Do not show its question.
  const questions = Questions.map((question) => ({ ...question, results: question.answer(db) })).filter(
    (question) => question.results.length
  );
  const output = byId("output");
  const code = output.querySelector("code");
  const answer = output.querySelector(".answer");
  const status = byId("answer-status");
  let currentRun = 0;

  // Type the query. Every letter has its place from the start, so nothing moves.
  async function typeSql(sql, isCurrent) {
    renderSql(code, sql);
    const letters = [];
    for (const span of code.children) {
      const parts = [...span.textContent].map((letter) => el("span", { className: "untyped" }, letter));
      span.replaceChildren(...parts);
      letters.push(...parts);
    }
    const start = performance.now();
    let shown = 0;
    while (shown < letters.length) {
      const now = await new Promise(requestAnimationFrame);
      if (!isCurrent()) return;
      const target = Math.min(letters.length, Math.ceil(((now - start) / TYPING_MS) * letters.length));
      for (; shown < target; shown += 1) letters[shown].className = "";
    }
  }

  async function ask(question) {
    const run = ++currentRun;
    const isCurrent = () => run === currentRun;
    for (const button of byId("questions").children) {
      button.setAttribute("aria-pressed", String(button.dataset.question === question.id));
    }
    status.textContent = "";

    if (reducedMotion.matches) {
      renderSql(code, question.sql);
      renderAnswer(answer, question);
    } else {
      answer.classList.add("is-hidden");
      answer.inert = true;
      const typing = typeSql(question.sql, isCurrent);
      await wait(FADE_OUT_MS);
      if (!isCurrent()) return;
      renderAnswer(answer, question);
      await typing;
      await wait(PAUSE_MS);
      if (!isCurrent()) return;
    }

    answer.inert = false;
    answer.classList.remove("is-hidden");
    const lines = [...answer.querySelectorAll("li")].map((item) => item.textContent);
    status.textContent = `${countResults(lines.length)}: ${lines.join("; ")}`;
  }

  byId("questions").replaceChildren(
    ...questions.map((question, index) => {
      const button = el("button", { type: "button", "aria-pressed": String(index === 0) }, question.question);
      button.dataset.question = question.id;
      button.addEventListener("click", () => ask(question));
      return button;
    })
  );
  renderSql(code, questions[0].sql);
  renderAnswer(answer, questions[0]);

  // Make the output as tall as the longest answer, so a new answer does not move the page.
  function setOutputHeight() {
    const copy = output.cloneNode(true);
    copy.removeAttribute("id");
    copy.style.cssText = `position:absolute;visibility:hidden;min-height:0;width:${output.offsetWidth}px`;
    output.after(copy);
    const heights = questions.map((question) => {
      renderSql(copy.querySelector("code"), question.sql);
      renderAnswer(copy.querySelector(".answer"), question);
      return copy.getBoundingClientRect().height;
    });
    copy.remove();
    output.style.minHeight = `${Math.ceil(Math.max(...heights))}px`;
  }

  // Mobile browsers also resize when the address bar hides, so compare the width.
  let lastWidth = output.offsetWidth;
  new ResizeObserver(() => {
    if (output.offsetWidth === lastWidth) return;
    lastWidth = output.offsetWidth;
    setOutputHeight();
  }).observe(output);
  setOutputHeight();
  document.fonts.ready.then(setOutputHeight);
}

// ===== Links inside the page =====

// Open the content for an address such as "#work/trender" or "#writing".
// Return false when the browser can handle the address without help.
function openAddress(hash, { filter, behavior } = {}) {
  let id = hash.slice(1);
  if (Object.hasOwn(OLD_SECTION_FILTERS, id)) {
    filter = OLD_SECTION_FILTERS[id];
    id = "work";
  }
  if (filter) workTable.setFilter(filter);

  const [section, item] = id.split("/");
  if (section === "work" && item) workTable.reveal(item);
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

function initializeLinks() {
  document.addEventListener("click", (event) => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (!openAddress(link.hash, { filter: link.dataset.filter })) return;
    event.preventDefault();
    if (location.hash !== link.hash) history.pushState(null, "", link.hash);
  });
  window.addEventListener("hashchange", () => openAddress(location.hash));

  // The browser looked for the address before the content existed, so look again.
  if (location.hash && !openAddress(location.hash, { behavior: "instant" })) {
    byId(location.hash.slice(1))?.scrollIntoView({ behavior: "instant" });
  }
}

// ===== Start =====
async function start() {
  const [experienceText, categoryText, aboutText] = await Promise.all(
    ["experience.md", "work-categories.md", "about.txt"].map((name) => window.contentFiles[name])
  );
  const { roles, errors: roleErrors } = parseExperience(experienceText || "");
  const { categories, errors: categoryErrors } = parseWorkCategories(categoryText || "");
  for (const message of [...roleErrors, ...categoryErrors]) console.warn(message);

  const work = addSkills(PortfolioData, categories);
  renderQuestions({ experience: roles, work, career: CareerData, subjectsTaught: SubjectsTaughtData });
  renderWork(work, categories);
  renderExperience(roles, work);
  renderAbout(aboutText);
  renderFaqs();
  renderAcknowledgements();
  initializeLinks();
}

start();
