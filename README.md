<div align="center">

# Task Manager

**A minimal, server-rendered CRUD app — Node.js · Express · EJS · SQLite**

[![Node.js](https://img.shields.io/badge/Node.js-22%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)](https://expressjs.com)
[![SQLite](https://img.shields.io/badge/SQLite-3-003B57?logo=sqlite&logoColor=white)](https://www.sqlite.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

</div>

A minimal Task Manager CRUD application built with Node.js, Express, EJS, and SQLite. It lets you create, view, edit, and delete tasks through simple server-rendered pages — no frontend framework, no JavaScript build step, and no REST API layer.

## Screenshots

| Light mode | Dark mode |
|---|---|
| ![Task listing in light mode](docs/screenshots/task-list-light.png) | ![Task listing in dark mode](docs/screenshots/task-list-dark.png) |

## Features

- **Create** tasks with a title and an optional description
- **Read** all tasks on a single listing page, newest first
- **Update** a task's title and description from an edit form
- **Delete** a task from the listing, with a browser confirmation prompt
- Server-side validation: a title is required, whitespace-only titles are rejected, and descriptions remain optional
- Sensible empty state when there are no tasks
- Seed data: three sample tasks are inserted only when the `tasks` table is empty on startup
- Light/dark theme toggle with saved preference (respects your OS setting on first visit)
- Plain CSS with responsive layout, hover states, and visible keyboard focus

## Technology Stack

- Node.js 22 or later (required by better-sqlite3 13)
- Express 5
- EJS templates
- SQLite via better-sqlite3
- dotenv for environment configuration
- Plain CSS (no CSS framework or frontend library)

## Quick Start

```bash
git clone https://github.com/shubham17290/BASICTM.git
cd BASICTM
npm install
cp .env.example .env   # on Windows: copy .env.example .env
npm run dev
```

Then open http://localhost:3000 — you'll be redirected to the task listing at `/tasks`.

## Project Structure

```text
task-manager/
├── frontend/              # Everything the browser sees (server-rendered)
│   ├── views/
│   │   ├── index.ejs      # Task listing
│   │   ├── create.ejs     # Create-task form
│   │   └── edit.ejs       # Edit-task form
│   └── public/
│       └── style.css      # All styling (plain CSS)
├── backend/               # All server logic
│   ├── server.js          # Application entry point
│   ├── config/
│   │   └── db.js          # SQLite connection + schema/seed initialization
│   ├── controllers/
│   │   └── taskController.js  # Request handling, validation, and page rendering
│   ├── models/
│   │   └── taskModel.js   # All CRUD SQL queries live here
│   └── routes/
│       └── taskRoutes.js  # URL -> controller mapping (mounted at /tasks)
├── database/
│   ├── schema.sql         # CREATE TABLE for tasks
│   ├── seed.sql           # Initial sample tasks
│   └── tasks.db           # SQLite database (created automatically at runtime)
├── docs/
│   └── screenshots/       # README screenshots (light + dark)
├── .env                   # Local environment configuration (gitignored)
├── .env.example           # Example environment configuration
├── .gitignore
├── .gitattributes
├── package.json
├── package-lock.json
├── LICENSE
└── README.md
```

The app follows a simple MVC structure: models own the CRUD SQL, controllers handle requests and rendering, routes map URLs to controllers, and views contain only presentation.

## Database Schema

Defined in `database/schema.sql`. There is a single application table:

```sql
CREATE TABLE IF NOT EXISTS tasks (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  title TEXT NOT NULL,
  description TEXT,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);
```

- `id` — auto-incrementing primary key
- `title` — required task title
- `description` — optional; empty descriptions are stored as `NULL` and shown as "No description provided."
- `created_at` — creation timestamp, set automatically by SQLite; updates never modify it

## Application Routes

| Method | Route | Description |
|---|---|---|
| GET | `/` | Redirects to `/tasks` |
| GET | `/tasks` | List all tasks (newest first) |
| GET | `/tasks/create` | Show the create-task form |
| POST | `/tasks` | Create a new task |
| GET | `/tasks/:id/edit` | Show the edit form for a task (404 if it does not exist) |
| POST | `/tasks/:id` | Update a task (404 if it does not exist) |
| POST | `/tasks/:id/delete` | Delete a task (404 if it does not exist) |

These are the six task routes plus the root redirect. There are no JSON or REST API endpoints.

## Installation

```bash
npm install
```

> **Windows note:** if `npm install` fails while trying to build `better-sqlite3` with `node-gyp` (for example, "Could not find any Visual Studio installation"), run `npm install --ignore-scripts` instead. `better-sqlite3` ships prebuilt binaries for the supported platforms, so the app still runs. This fallback was verified from a clean copy with a fresh database.

The only scripts defined in `package.json` are:

- `npm run dev` — start the server with `node --watch` (restarts on file changes)
- `npm start` — start the server with `node backend/server.js`

## Environment Configuration

Copy the example environment file to `.env`:

```bash
cp .env.example .env
```

On Windows, use `copy .env.example .env` (Command Prompt) or `Copy-Item .env.example .env` (PowerShell).

`.env.example` contains:

```env
PORT=3000
DB_PATH=./database/tasks.db
```

- `PORT` — port the server listens on (default `3000` if unset)
- `DB_PATH` — path to the SQLite database file, resolved relative to the project root. The `database/` directory and database file are created automatically if they do not exist.

`.env` is gitignored; `.env.example` is committed as a template.

## Database Initialization and Seeding

Initialization happens in `backend/config/db.js` every time the application starts:

1. The directory for `DB_PATH` is created if needed, and the SQLite database is opened.
2. `database/schema.sql` is executed. It uses `CREATE TABLE IF NOT EXISTS`, so running it against an existing database is safe.
3. The application counts the rows in the `tasks` table.
4. `database/seed.sql` is executed **only when that count is zero**. If any task exists, seeding is skipped.

This means:

- A fresh database receives the three sample tasks: **Learn Node.js**, **Practice Express**, and **Learn EJS**.
- Restarting the server does not duplicate the sample tasks.
- Deleting one sample task is permanent across restarts, as long as at least one task remains in the table.
- A database that already contains user-created tasks is never seeded.
- Deleting every task and restarting the server re-inserts the three sample tasks, because the table is empty again. Keep at least one task if you want the listing to stay empty, or remove/adjust the seed step.

No marker table or schema version is used by the code; the seed decision is based only on whether the `tasks` table is empty.

## Running the Application

Development mode (auto-restarts on file changes):

```bash
npm run dev
```

Production-style start:

```bash
npm start
```

Then open http://localhost:3000 — you will be redirected to the task listing at http://localhost:3000/tasks.

If you change `PORT` in `.env`, use that port in the URL instead.

## CRUD Functionality

### Create

Open `/tasks/create` and submit the form. The title is required; the description is optional. The server trims both values, rejects a title that is empty or whitespace-only with a `400` response and an error message, stores an empty description as `NULL`, inserts the row, and redirects to the listing.

### Read

`GET /tasks` loads every task with:

```sql
SELECT * FROM tasks ORDER BY created_at DESC, id DESC;
```

Tasks are shown newest first. If the table is empty, the page renders a friendly empty-state message instead of a task list. Each card shows the title, description, ID, and creation date.

### Update

The **Edit** link opens `/tasks/:id/edit`. Submitting the form posts to `/tasks/:id`. The server verifies that the task exists (otherwise `404`), validates the title the same way as creation, updates only `title` and `description`, and redirects to the listing. `created_at` is never changed by an update.

### Delete

The **Delete** button posts to `/tasks/:id/delete` after a browser confirmation prompt. The server verifies that the task exists (otherwise `404`), deletes the row, and redirects to the listing. The confirmation prompt is only a client-side convenience; the delete route itself performs the deletion.

### Validation and Safety

- Titles and descriptions are trimmed before saving.
- Empty or whitespace-only titles are rejected; the form is re-rendered with the error and the submitted values preserved.
- Unknown, non-numeric, and negative task IDs return `404`.
- All user content is rendered with EJS's escaped `<%= %>` output, so HTML in a title or description is displayed as text.
- All CRUD SQL lives in `backend/models/taskModel.js` and uses parameterized `?` placeholders. Startup schema/seed SQL is confined to `backend/config/db.js` and the files in `database/`.

## Contributing

Contributions are welcome! Please open an issue first to discuss what you'd like to change, then fork the repository, create a feature branch, and submit a pull request. Keep changes minimal and consistent with the existing MVC structure.

## License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.
