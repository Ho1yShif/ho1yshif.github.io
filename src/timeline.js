// Return the left edge and width of a role's bar, as percentages of the chart.
// The chart runs from January of the first year to today.
export function barPosition(role, firstYear, today) {
  const start = firstYear * 12;
  const daysInMonth = new Date(today.getFullYear(), today.getMonth() + 1, 0).getDate();
  const end = today.getFullYear() * 12 + today.getMonth() + today.getDate() / daysInMonth;
  const toPercent = (month) => (100 * (Math.min(month, end) - start)) / (end - start);
  const left = toPercent(role.from.year * 12 + role.from.month - 1);
  const right = role.to ? toPercent(role.to.year * 12 + role.to.month) : 100;
  return { left, width: right - left };
}
