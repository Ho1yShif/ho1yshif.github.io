// Loads all the content of the site. The page and scripts/generate-llms.js both use this file.
import { checkCategories, parseExperience, parseWorkCategories } from "./parse-content.js";
import { addSkills } from "./work-data.js";

// Compare the lists in a value with the lists in its empty version.
function hasShape(value, empty) {
  if (Array.isArray(empty)) return Array.isArray(value);
  return Object.entries(empty).every(
    ([key, list]) => !Array.isArray(list) || Array.isArray(value?.[key]),
  );
}

// readText(name) returns the text of a file in content/, or null if the file did not load.
// A file with a problem gives empty content, and the errors list has a message for each problem.
export async function loadContent(readText) {
  const errors = [];
  const failedFiles = new Set();

  function reportFile(name, message) {
    errors.push(`${name}: ${message}`);
    failedFiles.add(name);
  }

  async function read(name) {
    const text = await readText(name);
    if (text === null) reportFile(name, "the file did not load");
    else if (!text.trim()) reportFile(name, "the file is empty");
    return text?.trim() ? text : "";
  }

  async function readJson(name, empty) {
    const text = await read(name);
    if (!text) return empty;
    try {
      const value = JSON.parse(text);
      if (hasShape(value, empty)) return value;
      reportFile(name, `the file must have the shape ${JSON.stringify(empty)}`);
    } catch (error) {
      reportFile(name, error.message);
    }
    return empty;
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
  // If one of the two files failed, every title would be an error.
  if (!failedFiles.has("work.json") && !failedFiles.has("work-categories.md")) {
    errors.push(...checkCategories(categories, work.items));
  }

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
