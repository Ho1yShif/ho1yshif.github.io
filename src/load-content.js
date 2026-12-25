// Loads all the content of the site. The page and scripts/generate-llms.js both use this file.
import { checkCategories, parseExperience, parseWorkCategories } from "./parse-content.js";
import { addSkills } from "./work-data.js";

// readText(name) returns the text of a file in content/, or null if the file did not load.
// A file with a problem gives empty content, and the errors list has a message for each problem.
export async function loadContent(readText) {
  const errors = [];

  async function read(name) {
    const text = await readText(name);
    if (text === null) errors.push(`${name}: the file did not load`);
    return text ?? "";
  }

  async function readJson(name, empty) {
    const text = await read(name);
    if (!text) return empty;
    try {
      return JSON.parse(text);
    } catch (error) {
      errors.push(`${name}: ${error.message}`);
      return empty;
    }
  }

  const [work, career, skills, faqs, acknowledgements, experienceText, categoryText, about] =
    await Promise.all([
      readJson("work.json", { metricsUpdated: "", items: [] }),
      readJson("career.json", { accomplishments: [], subjectsTaught: [] }),
      readJson("skills.json", []),
      readJson("faqs.json", []),
      readJson("acknowledgements.json", []),
      read("experience.md"),
      read("work-categories.md"),
      read("about.txt"),
    ]);

  const { roles, errors: roleErrors } = parseExperience(experienceText);
  const { categories, errors: categoryErrors } = parseWorkCategories(categoryText);
  errors.push(...roleErrors, ...categoryErrors);
  // If one of the two files did not load, every title would be an error.
  if (work.items.length && categories.length)
    errors.push(...checkCategories(categories, work.items));

  return {
    work: addSkills(work.items, categories),
    metricsUpdated: work.metricsUpdated,
    categories,
    experience: roles,
    career: career.accomplishments,
    subjectsTaught: career.subjectsTaught,
    skills,
    faqs,
    acknowledgements,
    about: about.trim(),
    errors,
  };
}
