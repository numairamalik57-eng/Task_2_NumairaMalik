/**
 * DecodeLabs Industrial Training Kit — Project 2
 * Backend API Development: Task Manager REST API
 *
 * Architecture principles applied:
 *  - Never trust the client → validation middleware runs first
 *  - Stateless → no server-side session, every request is self-contained
 *  - Semantic status codes → 200/201/204/400/401/403/404/429/500
 *  - Resources are nouns, methods are verbs → /api/tasks (GET/POST/PUT/DELETE)
 */

const express = require("express");
const cors = require("cors");

const taskRoutes = require("./routes/tasks");
const rateLimiter = require("./middleware/rateLimiter");

const app = express();
const PORT = process.env.PORT || 3000;

// ---- Global middleware ----
app.use(cors());
app.use(express.json()); // parses JSON request bodies
app.use(rateLimiter);

// ---- Health check (useful for uptime monitors / deployment checks) ----
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Task Manager API is running.",
    endpoints: {
      "GET /api/tasks": "List all tasks (supports ?completed=true|false)",
      "GET /api/tasks/:id": "Get a single task",
      "POST /api/tasks": "Create a new task",
      "PUT /api/tasks/:id": "Update an existing task",
      "DELETE /api/tasks/:id": "Delete a task",
    },
  });
});

// ---- Resource routes ----
app.use("/api/tasks", taskRoutes);

// ---- 404 handler for unknown routes ----
app.use((req, res) => {
  res.status(404).json({
    success: false,
    error: "Not Found",
    details: [`Route ${req.method} ${req.originalUrl} does not exist.`],
  });
});

// ---- Global error handler (500) — always last ----
// eslint-disable-next-line no-unused-vars
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({
    success: false,
    error: "Internal Server Error",
    details: ["Something went wrong on our end. Please try again later."],
  });
});

// Only auto-start the server when this file is run directly (e.g. `node server.js`).
// When required by the test suite, we export the app without binding a port,
// letting the test control its own port and lifecycle.
if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`🚀 Task Manager API running at http://localhost:${PORT}`);
  });
}

module.exports = app; // exported for testing
