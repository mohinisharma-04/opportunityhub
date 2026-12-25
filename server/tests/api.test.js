const test = require("node:test");
const assert = require("node:assert");

const API = "http://localhost:5000/api";

test("health check returns 200", async () => {
  const res = await fetch(`${API}/health`);
  assert.strictEqual(res.status, 200);
});

test("protected routes reject requests without token", async () => {
  for (const path of [
    "/auth/me",
    "/opportunities",
    "/applications",
    "/resume",
  ]) {
    const res = await fetch(API + path);
    assert.strictEqual(res.status, 401, path);
  }
});

test("fake token is rejected", async () => {
  const res = await fetch(`${API}/auth/me`, {
    headers: { Authorization: "Bearer fake" },
  });
  assert.strictEqual(res.status, 401);
});

test("unknown route returns 404", async () => {
  const res = await fetch(`${API}/nothing`);
  assert.strictEqual(res.status, 404);
});
