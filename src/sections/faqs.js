import { byId, createLinkList, el, renderInline } from "../dom.js";
import { createRow, setRowOpen } from "../rows.js";
import { renderSql } from "../sql.js";

export function renderFaqs(faqs) {
  const rows = faqs.map((faq) => {
    const code = el("code");
    if (faq.sql) renderSql(code, faq.sql);
    return createRow(`faqs/${faq.id}`, el("span", { className: "faq-question" }, faq.question), [
      faq.sql && el("pre", { className: "sql" }, code),
      el("p", {}, renderInline(faq.answer)),
      faq.links && createLinkList(faq.links),
    ]);
  });
  if (rows.length) setRowOpen(rows[0], true);
  byId("faq-rows").replaceChildren(...rows);
}
