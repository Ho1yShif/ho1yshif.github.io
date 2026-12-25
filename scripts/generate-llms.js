// Generate llms.txt and llms-full.txt from data.js and the files in content/.
// Run with: npm run llms
const fs = require("fs");
const path = require("path");
const parser = require("../content-parser.js");
const data = require("../data.js");

const siteUrl = "https://ho1yshif.github.io";

const summary =
  "Shifra Williams is a Developer Relations Engineer and Data Scientist. " +
  "This site lists their experience, work, and skills.";

const sections = [
  { id: "work", title: "Work", text: "Projects, teaching, talks, and writing" },
  { id: "experience", title: "Experience", text: "Work history" },
  { id: "about", title: "About", text: "Background and current role" },
  { id: "skills", title: "Skills", text: "Skills by category" },
  { id: "faqs", title: "FAQs", text: "Short answers to common questions" },
];

const contactLinks = [
  ["LinkedIn", "https://www.linkedin.com/in/shifra-williams/"],
  ["GitHub", "https://github.com/Ho1yShif/"],
  ["GitHub Sponsors", "https://github.com/sponsors/Ho1yShif"],
  ["Email", "mailto:shifraisaacs@gmail.com"],
];

// Read all content. The errors list has a message for each problem in the content files.
function loadSite(root) {
  const read = (name) => fs.readFileSync(path.join(root, "content", name), "utf8");
  const { roles, errors: roleErrors } = parser.parseExperience(read("experience.md"));
  const { categories, errors: categoryErrors } = parser.parseWorkCategories(read("work-categories.md"));
  return {
    data,
    categories,
    about: read("about.txt").trim(),
    db: {
      experience: roles,
      work: parser.addSkills(data.PortfolioData, categories),
      career: data.CareerData,
      subjectsTaught: data.SubjectsTaughtData,
    },
    errors: [
      ...roleErrors,
      ...categoryErrors,
      ...parser.checkCategories(categories, data.PortfolioData),
      ...parser.checkRelated(roles, data.PortfolioData),
    ],
  };
}

function linkList(links) {
  return links.map((link) => `[${link.type}](${link.url})`).join(", ");
}

function buildIndex() {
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
    ...contactLinks.map(([name, url]) => `- [${name}](${url})`),
    "",
    "## Optional",
    "",
    `- [Full content](${siteUrl}/llms-full.txt): All sections as one Markdown file`,
    "",
  ].join("\n");
}

function buildFull({ data, categories, about, db }) {
  const out = ["# Shifra Williams", "", `> ${summary}`, "", `Source: ${siteUrl}/`, ""];

  out.push("## Work", "", `Counts are as of ${data.METRICS_UPDATED}.`, "");
  for (const category of categories) {
    out.push(`### ${category.name}`, "");
    for (const item of db.work.filter((entry) => entry.skill === category.id)) {
      out.push(`#### ${item.title}`, "");
      out.push([item.role, item.organization, item.metric].filter(Boolean).join(", "), "");
      out.push(item.description, "");
      if (item.links.length) out.push(`Links: ${linkList(item.links)}`, "");
    }
  }

  out.push("## Experience", "");
  for (const job of db.experience) {
    out.push(`### ${job.role}, ${job.organization}`, "", job.dates, "");
    if (job.results.length) out.push(...job.results.map((result) => `- ${result}`), "");
    if (job.related.length) out.push(`Related work: ${job.related.join(", ")}`, "");
  }

  out.push("## About", "", about, "");

  out.push("## Skills", "");
  out.push(...data.SkillsData.map((group) => `- ${group.category}: ${group.tags.join(", ")}`), "");

  out.push("## FAQs", "");
  for (const faq of data.FaqData) {
    out.push(`### ${faq.question}`, "", faq.answer, "");
    const links = (faq.links || []).filter((link) => !link.url.startsWith("#"));
    if (links.length) out.push(`Links: ${links.map((link) => `[${link.text}](${link.url})`).join(", ")}`, "");
  }

  out.push("## Contact", "");
  out.push(...contactLinks.map(([name, url]) => `- [${name}](${url})`), "");

  return out.join("\n");
}

function main() {
  const root = path.join(__dirname, "..");
  const site = loadSite(root);
  if (site.errors.length) {
    console.error(`Fix these problems, then run "npm run llms" again:\n- ${site.errors.join("\n- ")}`);
    process.exit(1);
  }
  fs.writeFileSync(path.join(root, "llms.txt"), buildIndex(site));
  fs.writeFileSync(path.join(root, "llms-full.txt"), buildFull(site));
  console.log("Wrote llms.txt and llms-full.txt");
}

if (require.main === module) main();

module.exports = { loadSite, buildIndex, buildFull };
