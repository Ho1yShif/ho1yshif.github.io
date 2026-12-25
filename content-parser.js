// Reads content/experience.md and content/work-categories.md.
// The page and scripts/generate-llms.js both use this file.
(function (root, factory) {
  if (typeof module !== "undefined") module.exports = factory();
  else root.ContentParser = factory();
})(globalThis, function () {
  const MONTHS = [
    "january", "february", "march", "april", "may", "june",
    "july", "august", "september", "october", "november", "december",
  ];

  function slugify(text) {
    return text
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  // Return the lines that are not empty, with their line numbers in the file.
  // HTML comments are removed, but their line breaks stay so the numbers are correct.
  function readLines(text) {
    return text
      .replace(/\r\n?/g, "\n")
      .replace(/<!--[\s\S]*?-->/g, (comment) => comment.replace(/[^\n]/g, ""))
      .split("\n")
      .map((line, index) => ({ text: line.trim(), number: index + 1 }))
      .filter((line) => line.text);
  }

  // Months can be short or full names. "Dec 2025" becomes { year: 2025, month: 12 }. Return null if it is not a date.
  function parseMonth(text) {
    const match = /^([a-z]+)\.? (\d{4})$/i.exec(text);
    if (!match) return null;
    const name = match[1].toLowerCase();
    const month = name.length < 3 ? 0 : MONTHS.findIndex((full) => full.startsWith(name)) + 1;
    return month ? { year: Number(match[2]), month } : null;
  }

  // "Dec 2025 to now" becomes { from, to }. The end is null for a current role.
  function parseDates(text) {
    const parts = text.split(/\s+to\s+/i);
    if (parts.length !== 2) return { error: `cannot read the dates "${text}"` };
    const from = parseMonth(parts[0]);
    const isCurrent = parts[1].toLowerCase() === "now";
    const to = isCurrent ? null : parseMonth(parts[1]);
    if (!from || (!to && !isCurrent)) return { error: `cannot read the dates "${text}"` };
    if (to && to.year * 12 + to.month < from.year * 12 + from.month) {
      return { error: `the role ends before it starts: "${text}"` };
    }
    return { from, to };
  }

  function parseExperience(text) {
    const errors = [];
    const blocks = [];
    let block = null;

    for (const line of readLines(text)) {
      const heading = /^##\s+(.+)$/.exec(line.text);
      if (heading) {
        block = {
          valid: true,
          hasDates: false,
          role: {
            id: "",
            line: line.number,
            organization: heading[1],
            role: "",
            from: null,
            to: null,
            dates: "",
            link: null,
            related: [],
            results: [],
          },
        };
        blocks.push(block);
        continue;
      }

      const report = (message) => {
        errors.push(`experience.md line ${line.number}: ${message}`);
        if (block) block.valid = false;
      };
      if (!block) {
        report(`this line comes before the first role: "${line.text}"`);
        continue;
      }

      const result = /^[-*]\s+(.+)$/.exec(line.text);
      const field = /^(Role|Dates|Link|Related):\s*(.+)$/i.exec(line.text);
      if (result) {
        block.role.results.push(result[1]);
      } else if (!field) {
        report(`cannot read "${line.text}"`);
      } else if (/^role$/i.test(field[1])) {
        block.role.role = field[2];
      } else if (/^link$/i.test(field[1])) {
        if (/^https?:\/\//.test(field[2])) block.role.link = field[2];
        else report(`the link must start with https://: "${field[2]}"`);
      } else if (/^related$/i.test(field[1])) {
        block.role.related.push(field[2]);
      } else {
        block.hasDates = true;
        const dates = parseDates(field[2]);
        if (dates.error) report(dates.error);
        else Object.assign(block.role, dates, { dates: field[2] });
      }
    }

    const roles = [];
    const usedIds = new Map();
    for (const { role, valid, hasDates } of blocks) {
      const missing = [!role.role && "Role", !hasDates && "Dates"].filter(Boolean);
      for (const name of missing) {
        errors.push(`experience.md line ${role.line}: ${role.organization} has no "${name}:" line`);
      }
      if (!valid || missing.length) continue;
      const slug = slugify(role.organization);
      const count = (usedIds.get(slug) || 0) + 1;
      usedIds.set(slug, count);
      role.id = count === 1 ? slug : `${slug}-${count}`;
      roles.push(role);
    }
    return { roles, errors };
  }

  function parseWorkCategories(text) {
    const errors = [];
    const categories = [];
    for (const line of readLines(text)) {
      const heading = /^##\s+(.+)$/.exec(line.text);
      const item = /^[-*]\s+(.+)$/.exec(line.text);
      const category = categories.at(-1);
      if (heading) {
        categories.push({ id: slugify(heading[1]), name: heading[1], titles: [] });
      } else if (item && category) {
        category.titles.push(item[1]);
      } else {
        errors.push(`work-categories.md line ${line.number}: cannot read "${line.text}"`);
      }
    }
    return { categories, errors };
  }

  // Compare the category file with the work list.
  function checkCategories(categories, work) {
    const errors = [];
    const listed = categories.flatMap((category) => category.titles);
    const titles = new Set(work.map((item) => item.title));
    for (const title of new Set(listed)) {
      if (!titles.has(title)) errors.push(`work-categories.md: "${title}" is not a title in data.js`);
      if (listed.filter((other) => other === title).length > 1) {
        errors.push(`work-categories.md: "${title}" is listed more than once`);
      }
    }
    for (const title of titles) {
      if (!listed.includes(title)) errors.push(`work-categories.md: "${title}" has no category`);
    }
    return errors;
  }

  function checkRelated(roles, work) {
    const titles = new Set(work.map((item) => item.title));
    return roles.flatMap((role) =>
      role.related
        .filter((title) => !titles.has(title))
        .map((title) => `experience.md: ${role.organization} has related work "${title}", which is not a title in data.js`)
    );
  }

  // Add the category id to each work entry. An entry without a category has skill: null.
  function addSkills(work, categories) {
    return work.map((item) => {
      const category = categories.find((c) => c.titles.includes(item.title));
      return { ...item, skill: category ? category.id : null };
    });
  }

  // Return the left edge and width of a role's bar, as percentages of the chart.
  // The chart runs from January of the first year to today.
  function barPosition(role, firstYear, today) {
    const start = firstYear * 12;
    const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
    const end = today.getFullYear() * 12 + today.getMonth() + today.getDate() / daysInMonth;
    const toPercent = (month) => (100 * (Math.min(month, end) - start)) / (end - start);
    const left = toPercent(role.from.year * 12 + role.from.month - 1);
    const right = role.to ? toPercent(role.to.year * 12 + role.to.month) : 100;
    return { left, width: right - left };
  }

  // Split "See [this](address)" into text parts and link parts.
  function parseInline(text) {
    const parts = [];
    let end = 0;
    for (const match of text.matchAll(/\[([^\]]+)\]\(((?:[^()\s]|\([^()\s]*\))+)\)/g)) {
      if (match.index > end) parts.push({ text: text.slice(end, match.index) });
      parts.push({ text: match[1], url: match[2] });
      end = match.index + match[0].length;
    }
    if (end < text.length) parts.push({ text: text.slice(end) });
    return parts;
  }

  return {
    slugify,
    parseExperience,
    parseWorkCategories,
    checkCategories,
    checkRelated,
    addSkills,
    barPosition,
    parseInline,
  };
});
