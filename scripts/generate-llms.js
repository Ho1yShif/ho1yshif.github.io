// Generate llms.txt and llms-full.txt from the files in content/.
// Run with: npm run llms
import fs from "node:fs";
import path from "node:path";
import { loadContent } from "../src/load-content.js";

const root = path.join(import.meta.dirname, "..");

const siteUrl = "https://ho1yshif.github.io";

const summary =
  "Shifra Williams is a Senior Developer Relations Engineer and Data Scientist. " +
  "This site lists their experience, work, and skills.";

const sections = [
  { id: "work", title: "Work", text: "Projects, teaching, talks, and writing" },
  { id: "experience", title: "Experience", text: "Work history" },
  { id: "about", title: "About", text: "Background and current role" },
  { id: "skills", title: "Skills", text: "Skills by category" },
  { id: "faqs", title: "FAQs", text: "Short answers to common questions" },
];

export const contactLinks = [
  ["LinkedIn", "https://www.linkedin.com/in/shifra-williams/"],
  ["GitHub", "https://github.com/Ho1yShif/"],
  ["GitHub Sponsors", "https://github.com/sponsors/Ho1yShif"],
  ["Email", "mailto:shifraisaacs@gmail.com"],
];

export function readContentFile(name) {
  return fs.readFileSync(path.join(root, "content", name), "utf8");
}

const contactLines = contactLinks.map(([name, url]) => `- [${name}](${url})`);

// A work link has a type, and an FAQ link has text.
function formatLinks(links) {
  return `Links: ${links.map(({ text, type, url }) => `[${text ?? type}](${url})`).join(", ")}`;
}

export function buildIndex() {
  return [
    "# Shifra Williams",
    "",
    `> ${summary}`,
    "",
    "The site is a single page. Each section below is an anchor on that page.",
    `The full text of every section is in [llms-full.txt](${siteUrl}/llms-full.txt).`,
    "",
    "## Sections",
    "",
    `- [Home](${siteUrl}/): Introduction and contact links`,
    ...sections.map((s) => `- [${s.title}](${siteUrl}/#${s.id}): ${s.text}`),
    "",
    "## Contact",
    "",
    ...contactLines,
    "",
    "## Optional",
    "",
    `- [Full content](${siteUrl}/llms-full.txt): All sections as one Markdown file`,
    "",
  ].join("\n");
}

export function buildFull({ work, metricsUpdated, categories, experience, about, skills, faqs }) {
  const out = ["# Shifra Williams", "", `> ${summary}`, "", `Source: ${siteUrl}/`, ""];

  out.push("## Work", "", `Counts are as of ${metricsUpdated}.`, "");
  for (const category of categories) {
    out.push(`### ${category.name}`, "");
    for (const item of work.filter((entry) => entry.skill === category.id)) {
      out.push(`#### ${item.title}`, "");
      out.push([item.role, item.organization, item.metric].filter(Boolean).join(", "), "");
      out.push(item.description, "");
      if (item.links.length) out.push(formatLinks(item.links), "");
    }
  }

  out.push("## Experience", "");
  for (const job of experience) {
    out.push(`### ${job.role}, ${job.organization}`, "", job.dates, "");
    if (job.results.length) out.push(...job.results.map((result) => `- ${result}`), "");
  }

  out.push("## About", "", about, "");

  out.push("## Skills", "");
  out.push(...skills.map((group) => `- ${group.category}: ${group.tags.join(", ")}`), "");

  out.push("## FAQs", "");
  for (const faq of faqs) {
    out.push(`### ${faq.question}`, "", faq.answer, "");
    if (faq.links) out.push(formatLinks(faq.links), "");
  }

  out.push("## Contact", "");
  out.push(...contactLines, "");

  return out.join("\n");
}

async function main() {
  const content = await loadContent(readContentFile);
  if (content.errors.length) {
    console.error(
      `Fix these problems, then run "npm run llms" again:\n- ${content.errors.join("\n- ")}`,
    );
    process.exit(1);
  }
  fs.writeFileSync(path.join(root, "llms.txt"), buildIndex());
  fs.writeFileSync(path.join(root, "llms-full.txt"), buildFull(content));
  console.log("Wrote llms.txt and llms-full.txt");
}

if (process.argv[1] && import.meta.filename === fs.realpathSync(process.argv[1])) await main();
