import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { readContentFile } from "../scripts/generate-llms.js";

const root = path.join(import.meta.dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("Work comes before Experience, and llms.txt is the last link", () => {
  assert.ok(html.indexOf('<section id="work"') < html.indexOf('<section id="experience"'));
  assert.equal([...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].at(-1)[1], "llms.txt");
});

test("the pronouns come after the name, and the first screen has no numbers", () => {
  assert.match(html, /<h1>Shifra Williams<\/h1>\s*<p class="pronouns">she\/they<\/p>/);
  assert.doesNotMatch(html, /class="proof"/);
});

test("the structured data has the current role", () => {
  const person = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(person.jobTitle, "Developer Relations Engineer");
  assert.equal(person.worksFor.name, "Render");
});

test("every local file in index.html and every work image exists", () => {
  const files = [...html.matchAll(/(?:href|src)="([^"#:]+)"/g)].map((m) => m[1]);
  for (const { image } of JSON.parse(readContentFile("work.json")).items) {
    if (image) files.push(...[480, image.width].map((w) => `assets/images/work/${image.name}-${w}.webp`));
  }
  for (const file of files) assert.ok(fs.existsSync(path.join(root, file)), file);
});

test("the resume links open a page, because a file download breaks the Back button on phones", () => {
  const links = [...html.matchAll(/<a\s[^>]*href="([^"]+)"[^>]*>Resume<\/a>/g)].map((m) => m[1]);
  assert.equal(links.length, 2);
  for (const link of links) assert.match(link, /\/preview$/);
});
