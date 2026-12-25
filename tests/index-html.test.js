const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { PortfolioData } = require("../data.js");

const root = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(root, "index.html"), "utf8");

test("the first screen shows the metric of each linked work entry", () => {
  for (const id of ["render-video", "lua-learning", "crash-course"]) {
    const value = PortfolioData.find((item) => item.id === id).metric.split(" ")[0];
    const link = html.match(new RegExp(`<a href="#work/${id}">([\\s\\S]*?)</a>`));
    assert.ok(link && link[1].includes(value), `${id} must show ${value}`);
  }
});

test("Work comes before Experience, and llms.txt is the last link", () => {
  assert.ok(html.indexOf('<section id="work"') < html.indexOf('<section id="experience"'));
  assert.equal([...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].at(-1)[1], "llms.txt");
});

test("the structured data has the current role", () => {
  const person = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  assert.equal(person.jobTitle, "Developer Relations Engineer");
  assert.equal(person.worksFor.name, "Render");
});

test("every local file in index.html and every work image exists", () => {
  const files = [...html.matchAll(/(?:href|src)="([^"#:]+)"/g)].map((m) => m[1]);
  for (const { image } of PortfolioData) {
    if (image) files.push(...[480, image.width].map((w) => `assets/images/work/${image.name}-${w}.webp`));
  }
  for (const file of files) assert.ok(fs.existsSync(path.join(root, file)), file);
});
