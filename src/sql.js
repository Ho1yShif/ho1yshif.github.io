import { el } from "./dom.js";

const SQL_KEYWORDS = /^(select|from|where|and|order|by|desc|limit|is|not|null)$/;

// Split a query into parts, each with the class for its color.
function colorSql(sql) {
  let previous = "";
  return sql.match(/'[^']*'|\w+|\s+|[^\w\s']+/g).map((text) => {
    let className = "";
    if (text.startsWith("'")) className = "sql-string";
    else if (SQL_KEYWORDS.test(text)) className = "sql-keyword";
    else if (previous === "from") className = "sql-table";
    if (text.trim()) previous = text;
    return { text, className };
  });
}

export function renderSql(code, sql) {
  code.replaceChildren(
    ...colorSql(sql).map(({ text, className }) => el("span", { className }, text)),
  );
}

export function countResults(count) {
  return `${count} ${count === 1 ? "result" : "results"} returned`;
}
