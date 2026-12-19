// Generate llms.txt and llms-full.txt from data.js and content/about.txt.
// Run with: npm run llms
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");
const siteUrl = "https://ho1yshif.github.io";

// data.js declares top-level consts for the browser. Expose them to this script.
const dataSource = fs.readFileSync(path.join(root, "data.js"), "utf8");
const data = vm.runInNewContext(
  `${dataSource}
  ({ ExperiencesData, PortfolioData, SkillsData, AcknowledgementsData, VIDEOS_UPDATED });`
);
const about = fs.readFileSync(path.join(root, "content", "about.txt"), "utf8").trim();

const summary =
  "Shifra Williams is a Developer Relations Engineer and Data Scientist. " +
  "This site lists her experience, projects, videos, speaking appearances, writing, and skills.";

const sections = [
  { id: "about", title: "About", text: "Background and current role" },
  { id: "experience", title: "Experience", text: "Work history" },
  { id: "projects", title: "Projects", text: "Selected projects with links" },
  { id: "videos", title: "Videos", text: "Videos and talks with view counts" },
  { id: "appearances", title: "Appearances", text: "Talks, workshops, podcasts, and interviews" },
  { id: "writing", title: "Writing", text: "Blog posts" },
  { id: "skills", title: "Skills", text: "Skills by category" },
];

const contactLinks = [
  ["LinkedIn", "https://www.linkedin.com/in/shifra-williams/"],
  ["GitHub", "https://github.com/Ho1yShif/"],
  ["GitHub Sponsors", "https://github.com/sponsors/Ho1yShif"],
  ["Email", "mailto:shifraisaacs@gmail.com"],
];

// Convert HTML anchors in data.js descriptions to Markdown links.
function toMarkdown(text) {
  return text
    .replace(/<a\s+[^>]*href="([^"]+)"[^>]*>(.*?)<\/a>/g, "[$2]($1)")
    .replace(/<[^>]+>/g, "")
    .replace(/^●\s*/gm, "- ");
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

function buildFull() {
  const out = ["# Shifra Williams", "", `> ${summary}`, "", `Source: ${siteUrl}/`, ""];

  out.push("## About", "", about, "");

  out.push("## Experience", "");
  for (const job of data.ExperiencesData) {
    out.push(`### ${job.role}, ${job.organization}`, "");
    out.push(`${job.from_date} to ${job.to_date}`, "");
    out.push(toMarkdown(job.description), "");
  }

  out.push("## Projects", "");
  for (const item of data.PortfolioData.filter((p) => p.type === "project")) {
    out.push(`### ${item.title}`, "", item.description, "");
    if (item.links.length) out.push(`Links: ${linkList(item.links)}`, "");
  }

  out.push("## Videos", "", `View counts as of ${data.VIDEOS_UPDATED}.`, "");
  const videos = data.PortfolioData
    .filter((p) => p.type === "video" && p.youtubeId)
    .sort((a, b) => b.views - a.views);
  for (const item of videos) {
    const url = item.url || `https://www.youtube.com/watch?v=${item.youtubeId}`;
    const views = item.viewsLabel || item.views.toLocaleString("en-US");
    out.push(`### ${item.title}`, "");
    out.push(`${item.channel}, ${item.published} (${item.kind}). ${views} views.`, "");
    out.push(item.description, "", `Link: ${url}`, "");
  }

  out.push("## Appearances", "");
  for (const item of data.PortfolioData.filter((p) => p.type === "appearance")) {
    out.push(`### ${item.title}`, "");
    out.push(`${item.role}, ${item.organization} (${item.badge})`, "");
    out.push(item.description, "");
    if (item.links.length) out.push(`Links: ${linkList(item.links)}`, "");
  }

  out.push("## Writing", "");
  const posts = data.PortfolioData
    .filter((p) => p.type === "post")
    .sort((a, b) => b.published.localeCompare(a.published));
  for (const post of posts) {
    out.push(`- [${post.title}](${post.url}), ${post.publication}, ${post.published}`);
  }
  out.push("");

  out.push("## Skills", "");
  for (const group of data.SkillsData) {
    out.push(`- ${group.category}: ${group.tags.join(", ")}`);
  }
  out.push("");

  out.push("## Contact", "");
  out.push(...contactLinks.map(([name, url]) => `- [${name}](${url})`), "");

  return out.join("\n");
}

fs.writeFileSync(path.join(root, "llms.txt"), buildIndex());
fs.writeFileSync(path.join(root, "llms-full.txt"), buildFull());
console.log("Wrote llms.txt and llms-full.txt");
