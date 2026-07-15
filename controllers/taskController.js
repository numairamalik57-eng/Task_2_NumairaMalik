/**
 * Task Controller — the "brain" that processes requests and
 * communicates state back via semantic HTTP status codes.
 */

const tasksDB = require("../data/tasks");

// GET /api/tasks — Retrieval. Safe. Idempotent.
function getAllTasks(req, res) {
  const { completed } = req.query;
  let result = tasksDB.getAll();

  // Optional filtering via query param, e.g. /api/tasks?completed=true
  if (completed !== undefined) {
    const isCompleted = completed === "true";
    result = result.filter((t) => t.completed === isCompleted);
  }

  res.status(200).json({
    success: true,
    count: result.length,
    data: result,
  });
}

// GET /api/tasks/:id
function getTaskById(req, res) {
  const task = tasksDB.getById(req.params.id);

  if (!task) {
    return res.status(404).json({
      success: false,
      error: "Not Found",
      details: [`No task exists with id ${req.params.id}.`],
    });
  }

  res.status(200).json({ success: true, data: task });
}

// POST /api/tasks — Creation. Unsafe. Non-idempotent.
function createTask(req, res) {
  const newTask = tasksDB.create(req.body);
  res.status(201).json({
    success: true,
    message: "Task created successfully.",
    data: newTask,
  });
}

// PUT /api/tasks/:id — Update. Replacement.
function updateTask(req, res) {
  const updated = tasksDB.update(req.params.id, req.body);

  if (!updated) {
    return res.status(404).json({
      success: false,
      error: "Not Found",
      details: [`No task exists with id ${req.params.id}.`],
    });
  }

  res.status(200).json({
    success: true,
    message: "Task updated successfully.",
    data: updated,
  });
}

// DELETE /api/tasks/:id — Removal.
function deleteTask(req, res) {
  const removed = tasksDB.remove(req.params.id);

  if (!removed) {
    return res.status(404).json({
      success: false,
      error: "Not Found",
      details: [`No task exists with id ${req.params.id}.`],
    });
  }

  // 204 No Content — successful deletion, nothing to return
  res.status(204).send();
}

module.exports = {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
};
