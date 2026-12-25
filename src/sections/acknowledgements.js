import { byId, createLink, el } from "../dom.js";
import { renderSql } from "../sql.js";

export function renderAcknowledgements(acknowledgements) {
  renderSql(byId("acknowledgements-sql"), "select name from acknowledgements");
  byId("acknowledgements-names").replaceChildren(
    ...acknowledgements.map(({ name, url }) => el("li", {}, createLink({ text: name, url }))),
  );
}
