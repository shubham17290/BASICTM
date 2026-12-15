const db = require("../config/db");

// Retrieve all tasks, newest first.
function getAllTasks() {
  return db
    .prepare("SELECT * FROM tasks ORDER BY created_at DESC, id DESC;")
    .all();
}

// Insert a new task. Description is optional (pass null when empty).
function createTask(title, description) {
  const info = db
    .prepare("INSERT INTO tasks (title, description) VALUES (?, ?)")
    .run(title, description);
  return info.lastInsertRowid;
}

// Retrieve a single task by ID. Returns undefined if not found.
function getTaskById(id) {
  return db.prepare("SELECT * FROM tasks WHERE id = ?").get(id);
}

// Update a task's title and description. Returns the update result;
// result.changes is 0 when no task matched the ID.
function updateTask(id, title, description) {
  return db
    .prepare("UPDATE tasks SET title = ?, description = ? WHERE id = ?")
    .run(title, description, id);
}

// Delete a task by ID. Returns the execution result
// (result.changes is 0 when no task matched the ID).
function deleteTask(id) {
  return db.prepare("DELETE FROM tasks WHERE id = ?").run(id);
}

module.exports = { getAllTasks, createTask, getTaskById, updateTask, deleteTask };
