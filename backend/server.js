require("dotenv").config();

const express = require("express");
const path = require("path");
// Importing db initializes the SQLite connection (see config/db.js).
const db = require("./config/db");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

// EJS configuration
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "..", "frontend", "views"));

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "..", "frontend", "public")));

// Routes
app.get("/", (req, res) => {
  res.redirect("/tasks");
});
app.use("/tasks", taskRoutes);

// Server. On Vercel the app is exported for serverless use (see
// api/index.js) instead of listening on a port.
const PORT = process.env.PORT || 3000;

if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
  });
}

module.exports = app;
