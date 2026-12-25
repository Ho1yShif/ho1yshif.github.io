import { byId, el } from "../dom.js";

export function renderAbout(about, skills) {
  const paragraphs = about.split("\n").filter((line) => line.trim());
  byId("about-text").replaceChildren(...paragraphs.map((line) => el("p", {}, line.trim())));
  byId("skills").replaceChildren(
    ...skills.map(({ category, tags }) =>
      el("div", {}, el("dt", {}, category), el("dd", {}, tags.join(", "))),
    ),
  );
}
