const { checkBusinessDay, nextBusinessDay } = require("../src/businessDay");
 
test("Christmas Day is not a business day", () => {
  const result = checkBusinessDay("2026-12-25");
  expect(result.isBusinessDay).toBe(false);
});
 
test("an ordinary Tuesday is a business day", () => {
  const result = checkBusinessDay("2026-07-28");
  expect(result.isBusinessDay).toBe(true);
});
 
test("next business day after New Year's Day skips correctly", () => {
  const next = nextBusinessDay("2026-01-01");
  expect(next).toBe("2026-01-02");
});