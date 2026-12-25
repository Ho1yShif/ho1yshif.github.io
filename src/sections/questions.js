import { byId, createLink, createToggleButtons, el, reducedMotion, setPressed } from "../dom.js";
import { heroQuestions } from "../hero-questions.js";
import { countResults, renderSql } from "../sql.js";

const TYPING_MS = 500;
const FADE_OUT_MS = 120;
const PAUSE_MS = 100;

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

function renderAnswer(container, { results }) {
  container.replaceChildren(
    el("p", { className: "result-count" }, countResults(results.length)),
    el(
      "ul",
      { className: "results" },
      results.map(({ text, link }) =>
        el("li", {}, text, text && link && ", ", link && createResultLink(link)),
      ),
    ),
  );
}

// A current role can have no link in experience.md.
function createResultLink(link) {
  return link.url ? createLink(link) : link.text;
}

export function renderQuestions(content) {
  // An answer is empty when its content file did not load. Do not show its question.
  const questions = heroQuestions
    .map((question) => ({ ...question, results: question.answer(content) }))
    .filter((question) => question.results.length);
  document.querySelector(".ask").hidden = !questions.length;
  if (!questions.length) return;

  const buttons = byId("questions");
  const output = byId("output");
  const code = output.querySelector("code");
  const answer = output.querySelector(".answer");
  const status = byId("answer-status");
  let currentRun = 0;

  // Type the query. Every letter has its place from the start, so nothing moves.
  async function typeSql(sql, isCurrent) {
    renderSql(code, sql);
    const letters = [];
    for (const span of code.children) {
      const parts = [...span.textContent].map((letter) =>
        el("span", { className: "untyped" }, letter),
      );
      span.replaceChildren(...parts);
      letters.push(...parts);
    }
    const start = performance.now();
    let shown = 0;
    while (shown < letters.length) {
      const now = await new Promise(requestAnimationFrame);
      if (!isCurrent()) return;
      const target = Math.min(
        letters.length,
        Math.ceil(((now - start) / TYPING_MS) * letters.length),
      );
      for (; shown < target; shown += 1) letters[shown].className = "";
    }
  }

  async function ask(question) {
    const run = ++currentRun;
    const isCurrent = () => run === currentRun;
    setPressed(buttons, question.id);
    status.textContent = "";

    if (reducedMotion.matches) {
      renderSql(code, question.sql);
      renderAnswer(answer, question);
    } else {
      answer.classList.add("is-hidden");
      answer.inert = true;
      const typing = typeSql(question.sql, isCurrent);
      await wait(FADE_OUT_MS);
      if (!isCurrent()) return;
      renderAnswer(answer, question);
      await typing;
      await wait(PAUSE_MS);
      if (!isCurrent()) return;
    }

    answer.inert = false;
    answer.classList.remove("is-hidden");
    const lines = [...answer.querySelectorAll("li")].map((item) => item.textContent);
    status.textContent = `${countResults(lines.length)}: ${lines.join("; ")}`;
  }

  createToggleButtons(
    buttons,
    questions.map(({ id, question }) => ({ id, label: question })),
    (id) => ask(questions.find((question) => question.id === id)),
  );
  setPressed(buttons, questions[0].id);
  renderSql(code, questions[0].sql);
  renderAnswer(answer, questions[0]);

  // Measure the longest answer. Wide screens reserve its height in styles.css.
  function measureLongestAnswer() {
    const copy = output.cloneNode(true);
    copy.removeAttribute("id");
    copy.style.cssText = `position:absolute;visibility:hidden;min-height:0;width:${output.offsetWidth}px`;
    output.after(copy);
    const heights = questions.map((question) => {
      renderSql(copy.querySelector("code"), question.sql);
      renderAnswer(copy.querySelector(".answer"), question);
      return copy.getBoundingClientRect().height;
    });
    copy.remove();
    output.style.setProperty("--longest-answer", `${Math.ceil(Math.max(...heights))}px`);
  }

  // Mobile browsers also resize when the address bar hides, so compare the width.
  let lastWidth = output.offsetWidth;
  new ResizeObserver(() => {
    if (output.offsetWidth === lastWidth) return;
    lastWidth = output.offsetWidth;
    measureLongestAnswer();
  }).observe(output);
  measureLongestAnswer();
  document.fonts.ready.then(measureLongestAnswer);
}
