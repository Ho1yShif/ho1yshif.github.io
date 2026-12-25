import test from "node:test";
import assert from "node:assert/strict";
import { readContentFile } from "../scripts/generate-llms.js";
import { loadContent } from "../src/load-content.js";

const CONTENT_FILES = [
  "work.json",
  "career.json",
  "skills.json",
  "faqs.json",
  "acknowledgements.json",
  "experience.md",
  "work-categories.md",
  "about.txt",
];
const LISTS = [
  "work",
  "categories",
  "experience",
  "career",
  "subjectsTaught",
  "skills",
  "faqs",
  "acknowledgements",
];

test("loads every content file with no errors", async () => {
  const content = await loadContent(readContentFile);
  assert.deepEqual(content.errors, []);
  assert.deepEqual(
    [
      content.work,
      content.experience,
      content.categories,
      content.skills,
      content.faqs,
      content.acknowledgements,
    ].map((list) => list.length),
    [28, 13, 4, 7, 6, 5],
  );
});

for (const name of CONTENT_FILES) {
  test(`keeps the other content when ${name} does not load`, async () => {
    const content = await loadContent((file) => (file === name ? null : readContentFile(file)));
    assert.equal(content.errors.length, 1);
    assert.match(content.errors[0], new RegExp(name));
    for (const key of LISTS) assert.ok(Array.isArray(content[key]), key);
    assert.equal(typeof content.about, "string");
  });
}

test("names a JSON file that it cannot read", async () => {
  const content = await loadContent((file) =>
    file === "faqs.json" ? "[{" : readContentFile(file),
  );
  assert.match(content.errors.join("\n"), /faqs\.json/);
  assert.deepEqual(content.faqs, []);
  assert.equal(content.work.length, 28);
});

test("reports a work title that has no category", async () => {
  const content = await loadContent((file) => {
    const text = readContentFile(file);
    return file === "work-categories.md" ? text.replace("- Trender\n", "") : text;
  });
  assert.match(content.errors.join("\n"), /"Trender" has no category/);
});
