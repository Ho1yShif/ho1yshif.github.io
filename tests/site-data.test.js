import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { buildFull, buildIndex, readContentFile } from "../scripts/generate-llms.js";
import { heroQuestions } from "../src/hero-questions.js";
import { loadContent } from "../src/load-content.js";
import { LINK_LABELS, getFeatured } from "../src/work-data.js";

const root = path.join(import.meta.dirname, "..");
const content = await loadContent(readContentFile);
const answer = (id, source = content) => heroQuestions.find((q) => q.id === id).answer(source);

test("the content files have no errors", () => assert.deepEqual(content.errors, []));

test("there are 28 work entries with unique ids and 13 roles", () => {
  assert.equal(content.work.length, 28);
  assert.equal(new Set(content.work.map((w) => w.id)).size, 28);
  assert.equal(content.experience.length, 13);
});

test("each filter has the expected number of entries", () => {
  assert.deepEqual(
    content.categories.map((c) => [c.name, content.work.filter((w) => w.skill === c.id).length]),
    [
      ["Build", 6],
      ["Teach", 7],
      ["Speak", 12],
      ["Write", 3],
    ],
  );
});

test("the featured cards are in the chosen order, with an image and a summary", () => {
  const featured = getFeatured(content.work);
  assert.deepEqual(
    featured.map((w) => w.id),
    ["render-video", "lua-learning", "ask-render", "crash-course"],
  );
  for (const w of featured) assert.ok(w.image && w.summary && w.links.length, w.title);
});

test("the first question is about accomplishments", () => {
  assert.equal(heroQuestions[0].id, "accomplishments");
});

test("every FAQ has a query, and no FAQ repeats a first-screen question", () => {
  const questions = heroQuestions.map((q) => q.question);
  for (const faq of content.faqs) {
    assert.ok(faq.sql, faq.question);
    assert.ok(!questions.includes(faq.question), faq.question);
  }
});

test("content files have no HTML codes, which the page would show as text", () => {
  for (const job of content.experience)
    for (const result of job.results) assert.doesNotMatch(result, /&#?\w+;/);
});

test("the table starts with Crash Course and TechLeadConf", () => {
  assert.deepEqual(
    content.work.slice(0, 2).map((w) => w.id),
    ["crash-course", "techleadconf"],
  );
});

test("work entries without links are at the end of the table", () => {
  const hasLinks = content.work.map((w) => w.links.length > 0);
  assert.ok(!hasLinks.slice(hasLinks.indexOf(false)).includes(true));
});

test("every work entry has an organization", () => {
  for (const w of content.work) assert.ok(w.organization, w.title);
});

test("the current roles question lists the roles without an end date", () => {
  assert.deepEqual(
    answer("now").map((r) => [r.text, r.link.text, r.link.url]),
    [
      ["Senior Developer Relations Engineer", "Render", "https://render.com"],
      ["Founder", "Saturdata", "https://saturdata.github.io/"],
      [
        "Educational Curriculum Designer",
        "Torpedo Software",
        "https://www.roblox.com/games/1334669864/Lua-Learning",
      ],
      ["Content Creator", "LinkedIn", "https://www.linkedin.com/in/shifra-williams"],
    ],
  );
});

test("the accomplishments question sorts by pride and stops at three", () => {
  const career = [1, 4, 2, 3].map((pride) => ({ highlight: `h${pride}`, url: "u", pride }));
  const rows = answer("accomplishments", { ...content, career });
  assert.deepEqual(
    rows.map((r) => r.link.text),
    ["h4", "h3", "h2"],
  );
});

test("the teaching question lists five subjects", () => assert.equal(answer("taught").length, 5));

test("the speaking question lists the Speak entries that have a YouTube link", () => {
  const rows = answer("speak");
  assert.equal(rows.length, 7);
  for (const r of rows) assert.match(r.link.url, /youtu\.?be/);
});

test("changing a category changes the speaking answer", () => {
  const work = content.work.map((w) => (w.id === "techleadconf" ? { ...w, skill: "teach" } : w));
  const rows = answer("speak", { ...content, work });
  assert.equal(rows.length, 6);
});

test("the generated files match the sources", () => {
  assert.equal(fs.readFileSync(path.join(root, "llms.txt"), "utf8"), buildIndex());
  assert.equal(fs.readFileSync(path.join(root, "llms-full.txt"), "utf8"), buildFull(content));
});

test("the text files put Work before Experience and say their", () => {
  for (const text of [buildIndex(), buildFull(content)]) {
    assert.match(text, /lists their experience/);
    assert.ok(text.search(/^(## |- \[)Work/m) < text.search(/^(## |- \[)Experience/m));
  }
});

test("each Spotify link goes to Spotify", () => {
  const links = content.work.flatMap((w) => w.links).filter((l) => l.type === "spotify");
  for (const l of links) assert.match(l.url, /^https:\/\/open\.spotify\.com\//);
});

test("every work link type has a label", () => {
  for (const { type } of content.work.flatMap((w) => w.links)) assert.ok(LINK_LABELS[type], type);
});
