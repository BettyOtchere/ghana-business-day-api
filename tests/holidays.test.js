const { getHolidays, getEasterSunday } = require("../src/holidays");
 
test("2026 holidays include New Year's Day", () => {
  const holidays = getHolidays(2026);
  expect(holidays).toContainEqual({ date: "2026-01-01", name: "New Year's Day" });
});
 
test("Easter Sunday 2026 falls on the correct date", () => {
  const easter = getEasterSunday(2026);
  expect(easter.toISOString().slice(0, 10)).toBe("2026-04-05");
});
 
test("Farmers' Day is always a Friday", () => {
  const holidays = getHolidays(2026);
  const farmers = holidays.find((h) => h.name === "Farmers' Day");
  const date = new Date(`${farmers.date}T00:00:00Z`);
  expect(date.getUTCDay()).toBe(5);
});