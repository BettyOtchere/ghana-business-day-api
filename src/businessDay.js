const { isHoliday } = require("./holidays");
 
function isWeekend(date) {
  const day = date.getUTCDay();
  return day === 0 || day === 6; // Sunday = 0, Saturday = 6
}
 
function toDate(dateStr) {
  return new Date(`${dateStr}T00:00:00Z`);
}
 
function formatDate(date) {
  return date.toISOString().slice(0, 10);
}
 
function checkBusinessDay(dateStr) {
  const date = toDate(dateStr);
  const year = date.getUTCFullYear();
 
  if (isWeekend(date)) {
    return { date: dateStr, isBusinessDay: false, reason: "weekend" };
  }
 
  const holiday = isHoliday(dateStr, year);
  if (holiday) {
    return { date: dateStr, isBusinessDay: false, reason: `public holiday: ${holiday.name}` };
  }
 
  return { date: dateStr, isBusinessDay: true, reason: "business day" };
}
 
function nextBusinessDay(dateStr) {
  let date = toDate(dateStr);
  do {
    date.setUTCDate(date.getUTCDate() + 1);
  } while (!checkBusinessDay(formatDate(date)).isBusinessDay);
  return formatDate(date);
}
 
module.exports = { checkBusinessDay, nextBusinessDay, isWeekend };
