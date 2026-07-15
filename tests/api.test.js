/**
 * Lightweight smoke tests — no extra test framework dependency needed.
 * Uses Node's built-in fetch (Node 18+) against a locally spun-up server.
 * Run with: npm test
 */

const app = require("../server");

const PORT = 4001;
let server;
const BASE = `http://localhost:${PORT}`;

function assert(condition, message) {
  if (!condition) throw new Error("❌ FAILED: " + message);
  console.log("✅ PASSED: " + message);
}

async function run() {
  server = app.listen(PORT);
  await new Promise((r) => setTimeout(r, 300));

  try {
    // 1. GET all tasks -> 200
    let res = await fetch(`${BASE}/api/tasks`);
    let body = await res.json();
    assert(res.status === 200, "GET /api/tasks returns 200");
    assert(Array.isArray(body.data), "GET /api/tasks returns an array");

    // 2. POST invalid task -> 400
    res = await fetch(`${BASE}/api/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "a" }),
    });
    assert(res.status === 400, "POST with short title returns 400");

    // 3. POST valid task -> 201
    res = await fetch(`${BASE}/api/tasks`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title: "Write unit tests", priority: "high" }),
    });
    body = await res.json();
    assert(res.status === 201, "POST valid task returns 201");
    const newId = body.data.id;

    // 4. GET by id -> 200
    res = await fetch(`${BASE}/api/tasks/${newId}`);
    assert(res.status === 200, "GET /api/tasks/:id returns 200 for existing task");

    // 5. GET nonexistent id -> 404
    res = await fetch(`${BASE}/api/tasks/99999`);
    assert(res.status === 404, "GET /api/tasks/:id returns 404 for missing task");

    // 6. GET invalid id -> 400
    res = await fetch(`${BASE}/api/tasks/not-a-number`);
    assert(res.status === 400, "GET /api/tasks/:id returns 400 for invalid id");

    // 7. DELETE -> 204
    res = await fetch(`${BASE}/api/tasks/${newId}`, { method: "DELETE" });
    assert(res.status === 204, "DELETE /api/tasks/:id returns 204");

    console.log("\n🎉 All tests passed!");
  } finally {
    server.close();
  }
}

run().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
