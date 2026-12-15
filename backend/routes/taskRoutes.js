const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");

// GET /tasks — list all tasks (router is mounted at /tasks in server.js)
router.get("/", taskController.getAllTasks);

// GET /tasks/create — display the create-task form
router.get("/create", taskController.showCreateForm);

// POST /tasks — create a new task
router.post("/", taskController.createTask);

// GET /tasks/:id/edit — display the edit form for a task
router.get("/:id/edit", taskController.showEditForm);

// POST /tasks/:id — update an existing task
router.post("/:id", taskController.updateTask);

// POST /tasks/:id/delete — delete a task
router.post("/:id/delete", taskController.deleteTask);

module.exports = router;
