/**
 * Task Routes — RESTful naming convention.
 * "Resources are Nouns. Methods are Verbs."
 * All routes live under /api/tasks
 */

const express = require("express");
const router = express.Router();

const {
  getAllTasks,
  getTaskById,
  createTask,
  updateTask,
  deleteTask,
} = require("../controllers/taskController");

const { validateTaskInput, validateIdParam } = require("../middleware/validate");

router.get("/", getAllTasks);
router.get("/:id", validateIdParam, getTaskById);
router.post("/", validateTaskInput, createTask);
router.put("/:id", validateIdParam, validateTaskInput, updateTask);
router.delete("/:id", validateIdParam, deleteTask);

module.exports = router;
