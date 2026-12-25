// Renders the page from the files in content/.
import { byId } from "./dom.js";
import { loadContent } from "./load-content.js";
import { initializeMenu } from "./menu.js";
import { initializeLinks } from "./navigation.js";
import { renderAbout } from "./sections/about.js";
import { renderAcknowledgements } from "./sections/acknowledgements.js";
import { renderExperience } from "./sections/experience.js";
import { renderFaqs } from "./sections/faqs.js";
import { renderQuestions } from "./sections/questions.js";
import { renderWork } from "./sections/work.js";
import { initializeTheme } from "./theme.js";

// "no-cache" shows an edited file after a normal reload.
async function fetchText(name) {
  try {
    const response = await fetch(`content/${name}`, { cache: "no-cache" });
    return response.ok ? await response.text() : null;
  } catch {
    return null;
  }
}

async function start() {
  const content = await loadContent(fetchText);
  for (const message of content.errors) console.warn(message);

  const sections = [
    () => renderQuestions(content),
    () => renderWork(content.work, content.categories),
    () => renderExperience(content.experience),
    () => renderAbout(content.about, content.skills),
    () => renderFaqs(content.faqs),
    () => renderAcknowledgements(content.acknowledgements),
  ];
  // A problem in one section must not stop the others.
  for (const render of sections) {
    try {
      render();
    } catch (error) {
      console.error(error);
    }
  }
  byId("copyright-year").textContent = new Date().getFullYear();
  initializeLinks();
  console.log("🍵 Poking around? Say hi: shifraisaacs@gmail.com");
}

initializeTheme();
initializeMenu();
start();
