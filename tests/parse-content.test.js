import test from "node:test";
import assert from "node:assert/strict";
import {
  parseExperience,
  parseWorkCategories,
  checkCategories,
  parseInline,
  slugify,
} from "../src/parse-content.js";
import { barPosition } from "../src/timeline.js";

const RENDER = `## Render

Role: Developer Relations Engineer
Dates: Dec 2025 to now
Link: https://render.com

- Made an ad with [11M+ views](https://example.com/a)
- Built an app
`;
const PROSE = `## Prose

Role: Growth Data Analyst Intern
Dates: Jan 2022 to May 2022

- Built a model
`;

test("reads every field of a role", () => {
  const { roles, errors } = parseExperience(RENDER);
  assert.deepEqual(errors, []);
  assert.deepEqual(roles, [
    {
      id: "render",
      line: 1,
      organization: "Render",
      role: "Developer Relations Engineer",
      from: { year: 2025, month: 12 },
      to: null,
      dates: "Dec 2025 – Present",
      link: "https://render.com",
      results: ["Made an ad with [11M+ views](https://example.com/a)", "Built an app"],
    },
  ]);
});

test("shows dates with a dash, whichever way the file writes them", () => {
  const dates = (text) =>
    parseExperience(PROSE.replace("Jan 2022 to May 2022", text)).roles[0].dates;
  for (const text of ["Jan 2022 to May 2022", "Jan 2022 – May 2022", "Jan 2022 - May 2022"]) {
    assert.equal(dates(text), "Jan 2022 – May 2022");
  }
  for (const text of ["Jan 2022 to now", "Jan 2022 – Present"])
    assert.equal(dates(text), "Jan 2022 – Present");
});

test("keeps the roles in file order", () => {
  const { roles } = parseExperience(`${PROSE}\n${RENDER}`);
  assert.deepEqual(
    roles.map((r) => r.id),
    ["prose", "render"],
  );
  assert.deepEqual(roles[0].to, { year: 2022, month: 5 });
});

test("ignores a role inside an HTML comment and keeps line numbers", () => {
  const { roles } = parseExperience(`<!--\n${PROSE}-->\n${RENDER}`);
  assert.deepEqual(
    roles.map((r) => r.id),
    ["render"],
  );
  assert.equal(roles[0].line, 9);
});

test("reads files with Windows line endings", () => {
  const { roles, errors } = parseExperience(RENDER.replace(/\n/g, "\r\n"));
  assert.deepEqual(errors, []);
  assert.equal(roles[0].organization, "Render");
});

test("gives two roles at one organization different ids", () => {
  const { roles } = parseExperience(`${PROSE}\n${PROSE}`);
  assert.deepEqual(
    roles.map((r) => r.id),
    ["prose", "prose-2"],
  );
});

for (const [name, from, to, message] of [
  ["a missing role", "Role: Growth Data Analyst Intern\n", "", /Prose.*Role/],
  ["a missing date", "Dates: Jan 2022 to May 2022\n", "", /Prose.*Dates/],
  ["an unknown month", "Jan 2022 to", "Jam 2022 to", /line 4.*Jam 2022/],
  ["a role that ends before it starts", "May 2022", "May 2021", /line 4.*before/],
  ["a line it cannot read", "- Built a model", "Built a model", /line 6.*Built a model/],
]) {
  test(`reports ${name}, skips the role, and keeps the others`, () => {
    const { roles, errors } = parseExperience(`${PROSE.replace(from, to)}\n${RENDER}`);
    assert.deepEqual(
      roles.map((r) => r.id),
      ["render"],
    );
    assert.equal(errors.length, 1);
    assert.match(errors[0], message);
  });
}

test("reads work categories in file order", () => {
  const { categories, errors } = parseWorkCategories(
    "## Build\n\n- Trender\n- A: b\n\n## Write\n\n- C\n",
  );
  assert.deepEqual(errors, []);
  assert.deepEqual(categories, [
    { id: "build", name: "Build", titles: ["Trender", "A: b"] },
    { id: "write", name: "Write", titles: ["C"] },
  ]);
});

test("reports a category line it cannot read", () => {
  const { errors } = parseWorkCategories("- Early\n## Build\nTrender\n");
  assert.equal(errors.length, 2);
});

test("reports missing, misspelled, and repeated titles", () => {
  const { categories } = parseWorkCategories("## Build\n- One\n- Too\n## Write\n- One\n");
  const errors = checkCategories(categories, [{ title: "One" }, { title: "Two" }]);
  assert.equal(errors.length, 3);
  assert.match(errors.join("\n"), /"Too"/);
  assert.match(errors.join("\n"), /"Two"/);
  assert.match(errors.join("\n"), /"One".*(twice|more than once)/);
});

test("splits inline links from text", () => {
  assert.deepEqual(parseInline("See [it](https://a.b/c?d=1) now"), [
    { text: "See " },
    { text: "it", url: "https://a.b/c?d=1" },
    { text: " now" },
  ]);
});

test("makes ids without accents or symbols", () => {
  assert.equal(slugify("JPMorgan Chase & Co."), "jpmorgan-chase-co");
});

test("places a past role from the start of its first month to the end of its last month", () => {
  const role = { from: { year: 2021, month: 7 }, to: { year: 2021, month: 12 } };
  const { left, width } = barPosition(role, 2021, new Date(2022, 11, 31, 23, 59));
  assert.ok(Math.abs(left - 25) < 0.1, `left is ${left}`);
  assert.ok(Math.abs(width - 25) < 0.1, `width is ${width}`);
});

test("ends the bar of a current role at today", () => {
  const role = { from: { year: 2022, month: 1 }, to: null };
  const { left, width } = barPosition(role, 2021, new Date(2022, 5, 15));
  assert.ok(Math.abs(left + width - 100) < 0.001);
});

test("keeps a role that starts in the future inside the chart", () => {
  const { left, width } = barPosition(
    { from: { year: 2030, month: 1 }, to: null },
    2021,
    new Date(2022, 5, 15),
  );
  assert.deepEqual([left, width], [100, 0]);
});

test("reports a month that only starts like a real month", () => {
  const { errors } = parseExperience(PROSE.replace("Jan 2022 to", "Marble 2022 to"));
  assert.match(errors.join(), /Marble 2022/);
});

test("reads full month names", () => {
  const { roles } = parseExperience(PROSE.replace("Jan 2022 to", "January 2022 to"));
  assert.equal(roles[0].from.month, 1);
});

test("reports a link that is not a full web address", () => {
  const { errors } = parseExperience(RENDER.replace("https://render.com", "render.com"));
  assert.match(errors.join(), /line 5.*render\.com/);
});

test("keeps parentheses inside a link address", () => {
  assert.deepEqual(parseInline("[a](https://x.org/b_(c)) d"), [
    { text: "a", url: "https://x.org/b_(c)" },
    { text: " d" },
  ]);
});
