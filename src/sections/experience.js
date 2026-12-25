import { byId, el, renderInline } from "../dom.js";
import { createRow, setRowOpen } from "../rows.js";
import { barPosition } from "../timeline.js";

function createJobRow(job, firstYear, today) {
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
      el("span", { className: "job-role" }, job.role),
    ),
    " ",
    el("span", { className: "job-dates" }, job.dates),
    el("span", { className: "track", "aria-hidden": "true" }, bar),
  );

  return createRow(`experience/${job.id}`, label, [
    job.results.length > 0 &&
      el(
        "ul",
        { className: "results-list" },
        job.results.map((result) => el("li", {}, renderInline(result))),
      ),
  ]);
}

export function renderExperience(jobs) {
  const container = byId("experience-rows");
  if (!jobs.length) {
    container.replaceChildren(
      el(
        "p",
        {},
        renderInline(
          "See my work history on [LinkedIn](https://www.linkedin.com/in/shifra-williams/).",
        ),
      ),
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
  const yearWidth = barPosition(
    { from: { year: firstYear + 1, month: 1 }, to: null },
    firstYear,
    today,
  ).left;
  container.style.setProperty("--year-width", `${yearWidth}%`);

  const rows = jobs.map((job) => createJobRow(job, firstYear, today));
  setRowOpen(rows[0], true);
  container.replaceChildren(
    el(
      "div",
      { className: "axis", "aria-hidden": "true" },
      el("div", { className: "axis-years" }, years),
    ),
    ...rows,
  );
}
