const fs = require("fs");
const path = require("path");
const Database = require("better-sqlite3");

// Resolve relative to the project root (two levels up from
// backend/config/), so the path works regardless of the current
// working directory.
const dbPath = path.resolve(
  __dirname,
  "..",
  "..",
  // On Vercel the filesystem is read-only except /tmp.
  process.env.DB_PATH ||
  (process.env.VERCEL ? "/tmp/tasks.db" : "./database/tasks.db")
);

const schemaPath = path.resolve(__dirname, "..", "..", "database", "schema.sql");
const seedPath = path.resolve(__dirname, "..", "..", "database", "seed.sql");

let db;

try {
  // Ensure the database directory exists before opening the database.
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });

  db = new Database(dbPath);

  // Enable foreign key support
  db.pragma("foreign_keys = ON");

  // Create the schema (if needed), then seed only when the tasks table is
  // completely empty. If any task already exists (seed or user-created),
  // seeding is skipped, so deleted tasks never reappear after a restart.
  const schema = fs.readFileSync(schemaPath, "utf8");
  const seed = fs.readFileSync(seedPath, "utf8");

  const initializeDatabase = db.transaction(() => {
    db.exec(schema);

    const { count } = db.prepare("SELECT COUNT(*) AS count FROM tasks").get();

    if (count === 0) {
      db.exec(seed);
    }
  });

  initializeDatabase();
} catch (error) {
  console.error(
    `Failed to initialize the SQLite database at ${dbPath}: ${error.message}`
  );
  process.exit(1);
}

console.log("SQLite database connected successfully!");

module.exports = db;
