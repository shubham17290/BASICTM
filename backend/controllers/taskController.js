const taskModel = require("../models/taskModel");

// Display the task listing page with all tasks from the database.
function getAllTasks(req, res) {
  try {
    const tasks = taskModel.getAllTasks();
    res.render("index", { tasks: tasks });
  } catch (error) {
    console.error("Failed to load tasks:", error);
    res.status(500).send("Something went wrong while loading tasks.");
  }
}

// Display the empty create-task form.
function showCreateForm(req, res) {
  res.render("create", {
    error: null,
    task: { title: "", description: "" },
  });
}

// Validate and save a new task, then redirect to the task listing.
function createTask(req, res) {
  const rawTitle = typeof req.body.title === "string" ? req.body.title : "";
  const rawDescription =
    typeof req.body.description === "string" ? req.body.description : "";

  const title = rawTitle.trim();
  const description = rawDescription.trim();

  if (!title) {
    return res.status(400).render("create", {
      error: "Title is required.",
      task: { title: rawTitle, description: rawDescription },
    });
  }

  try {
    taskModel.createTask(title, description || null);
    res.redirect("/tasks");
  } catch (error) {
    console.error("Failed to create task:", error);
    res.status(500).send("Something went wrong while creating the task.");
  }
}

// Display the edit form for an existing task.
function showEditForm(req, res) {
  try {
    const task = taskModel.getTaskById(req.params.id);

    if (!task) {
      return res.status(404).send("Task not found.");
    }

    res.render("edit", { error: null, task: task });
  } catch (error) {
    console.error("Failed to load task:", error);
    res.status(500).send("Something went wrong while loading the task.");
  }
}

// Validate and save updates to an existing task, then redirect to the listing.
function updateTask(req, res) {
  try {
    const existingTask = taskModel.getTaskById(req.params.id);

    if (!existingTask) {
      return res.status(404).send("Task not found.");
    }

    const rawTitle = typeof req.body.title === "string" ? req.body.title : "";
    const rawDescription =
      typeof req.body.description === "string" ? req.body.description : "";

    const title = rawTitle.trim();
    const description = rawDescription.trim();

    if (!title) {
      return res.status(400).render("edit", {
        error: "Title is required.",
        task: {
          id: existingTask.id,
          title: rawTitle,
          description: rawDescription,
        },
      });
    }

    taskModel.updateTask(existingTask.id, title, description || null);
    res.redirect("/tasks");
  } catch (error) {
    console.error("Failed to update task:", error);
    res.status(500).send("Something went wrong while updating the task.");
  }
}

// Delete an existing task, then redirect to the listing.
function deleteTask(req, res) {
  try {
    const task = taskModel.getTaskById(req.params.id);

    if (!task) {
      return res.status(404).send("Task not found.");
    }

    taskModel.deleteTask(task.id);
    res.redirect("/tasks");
  } catch (error) {
    console.error("Failed to delete task:", error);
    res.status(500).send("Something went wrong while deleting the task.");
  }
}

module.exports = { getAllTasks, showCreateForm, createTask, showEditForm, updateTask, deleteTask };
