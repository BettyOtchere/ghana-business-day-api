const express = require("express");
const { getHolidays } = require("./holidays");
const { checkBusinessDay, nextBusinessDay } = require("./businessDay");

const app = express();

function isValidDate(dateStr) {
  return /^\d{4}-\d{2}-\d{2}$/.test(dateStr) && !isNaN(Date.parse(dateStr));
}

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

app.get("/holidays", (req, res) => {
  const year = parseInt(req.query.year, 10);
  if (!year || year < 2000 || year > 2100) {
    return res.status(400).json({ error: "Provide a valid year, e.g. /holidays?year=2026" });
  }
  res.json({ year, holidays: getHolidays(year) });
});

app.get("/is-business-day", (req, res) => {
  const dateStr = req.query.date;
  if (!dateStr || !isValidDate(dateStr)) {
    return res.status(400).json({ error: "Provide a valid date as ?date=YYYY-MM-DD" });
  }
  res.json(checkBusinessDay(dateStr));
});

app.get("/next-business-day", (req, res) => {
  const dateStr = req.query.date;
  if (!dateStr || !isValidDate(dateStr)) {
    return res.status(400).json({ error: "Provide a valid date as ?date=YYYY-MM-DD" });
  }
  res.json({ from: dateStr, nextBusinessDay: nextBusinessDay(dateStr) });
});

module.exports = app;