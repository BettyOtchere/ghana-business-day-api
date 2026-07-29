const request = require("supertest");
const app = require("../src/app");
describe("GET /health", () => {
  it("returns status ok", async () => {
    const res = await request(app).get("/health");
    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("ok");
  });
});
describe("GET /is-business-day", () => {
  it("returns 400 when the date is missing", async () => {
    const res = await request(app).get("/is-business-day");
    expect(res.statusCode).toBe(400);
  });
  it("returns business day info for a valid date", async () => {
    const res = await request(app).get("/is-business-day?date=2026-07-28");
    expect(res.statusCode).toBe(200);
    expect(res.body.isBusinessDay).toBe(true);
  });
});
