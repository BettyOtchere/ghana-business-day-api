// Ghana public holidays.
// Fixed-date holidays are the same every year, so they are hardcoded per year.
// Good Friday, Easter Monday, and Farmers' Day move every year but follow a
// computable rule, so they are calculated rather than hardcoded.
// Eid al-Fitr and Eid al-Adha follow the Islamic lunar calendar and are
// confirmed close to the date each year, so they are deliberately NOT
// included here. See the README for why.
 
function getFixedHolidays(year) {
  return [
    { date: `${year}-01-01`, name: "New Year's Day" },
    { date: `${year}-01-07`, name: "Constitution Day" },
    { date: `${year}-03-06`, name: "Independence Day" },
    { date: `${year}-05-01`, name: "May Day (Workers' Day)" },
    { date: `${year}-08-04`, name: "Founders' Day" },
    { date: `${year}-09-21`, name: "Kwame Nkrumah Memorial Day" },
    { date: `${year}-12-25`, name: "Christmas Day" },
    { date: `${year}-12-26`, name: "Boxing Day" },
  ];
}
// Anonymous Gregorian algorithm for the date of Easter Sunday.
function getEasterSunday(year) {
  const a = year % 19;
  const b = Math.floor(year / 100);
  const c = year % 100;
  const d = Math.floor(b / 4);
  const e = b % 4;
  const f = Math.floor((b + 8) / 25);
  const g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4);
  const k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(Date.UTC(year, month - 1, day));
}
 
function formatDate(date) {
  return date.toISOString().slice(0, 10);
}
function getMovableChristianHolidays(year) {
  const easter = getEasterSunday(year);
 
  const goodFriday = new Date(easter);
  goodFriday.setUTCDate(easter.getUTCDate() - 2);
 
  const easterMonday = new Date(easter);
  easterMonday.setUTCDate(easter.getUTCDate() + 1);
 
  return [
    { date: formatDate(goodFriday), name: "Good Friday" },
    { date: formatDate(easterMonday), name: "Easter Monday" },
  ];
}
 
// Farmers' Day is the first Friday of December.
function getFarmersDay(year) {
  const date = new Date(Date.UTC(year, 11, 1));
  while (date.getUTCDay() !== 5) {
    date.setUTCDate(date.getUTCDate() + 1);
  }
  return { date: formatDate(date), name: "Farmers' Day" };
}
 
function getHolidays(year) {
  const holidays = [
    ...getFixedHolidays(year),
    ...getMovableChristianHolidays(year),
    getFarmersDay(year),
  ];
  return holidays.sort((a, b) => a.date.localeCompare(b.date));
}
 
function isHoliday(dateStr, year) {
  const holidays = getHolidays(year);
  return holidays.find((h) => h.date === dateStr) || null;
}
 
module.exports = { getHolidays, isHoliday, getEasterSunday };
