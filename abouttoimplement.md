# Task Manager — Next Phase Implementation Plan

## Phase 09: Authentication, Authorization & Multi-User Support

### 1. Project Objective

Upgrade the existing single-user Task Manager into a secure multi-user Task Management Application.

Every user should be able to:

- Create an account.
- Log in and log out.
- View only their own tasks.
- Create new tasks.
- Edit their own tasks.
- Delete their own tasks.
- Access their data across sessions.

### 2. Existing Technology Stack

Continue using the existing stack. Do not migrate technologies.

- Node.js
- Express.js
- EJS
- HTML
- CSS
- SQLite
- better-sqlite3

### 3. New Features

#### A. User Registration

- Registration form with name, email and password.
- Validate all required fields.
- Validate email format.
- Enforce unique email addresses.
- Hash passwords using bcrypt.
- Never store plain-text passwords.
- Show meaningful validation errors.

#### B. User Login

- Login using email and password.
- Verify credentials securely.
- Create an authenticated session.
- Redirect authenticated users to their task dashboard.
- Display appropriate errors for invalid credentials.

#### C. User Logout

- Provide a logout option.
- Destroy the active session.
- Redirect users to the login page.
- Prevent access to protected pages after logout.

#### D. Authentication Middleware

Create middleware to:

- Check whether a user is authenticated.
- Protect all task-related routes.
- Redirect unauthenticated users to login.
- Prevent authenticated users from accessing login/signup pages unnecessarily.

#### E. User-Specific Task Management

Modify the existing tasks table to associate each task with a user.

Add:

- user_id INTEGER NOT NULL
- Foreign key relationship with users.id.

Every task operation must enforce ownership.

Examples:

- User A must never see User B's tasks.
- User A must never edit User B's tasks.
- User A must never delete User B's tasks.

Use the authenticated session's user ID for ownership checks. Never trust a user_id supplied by a form or URL.

### 4. Database Changes

Create a users table:

- id INTEGER PRIMARY KEY
- name TEXT NOT NULL
- email TEXT UNIQUE NOT NULL
- password_hash TEXT NOT NULL
- created_at DATETIME DEFAULT CURRENT_TIMESTAMP

Update the existing tasks table:

- id INTEGER PRIMARY KEY
- user_id INTEGER NOT NULL
- title TEXT NOT NULL
- description TEXT
- created_at DATETIME
- FOREIGN KEY (user_id) REFERENCES users(id)

Enable SQLite foreign key enforcement.

IMPORTANT:

- Inspect the existing database before modifying it.
- Preserve existing task records.
- Existing tasks must not be lost during migration.
- Decide how legacy tasks will be handled. Since the old application had no user ownership, assign them to a clearly documented migration/admin owner or another explicit migration strategy.
- Use a safe, repeatable database migration.
- Do not recreate or reset the database.

### 5. Session Management & Security

Use:

- express-session
- bcrypt
- A persistent SQLite-compatible session store, if practical.

Security requirements:

- Store passwords as secure hashes.
- Use a strong session secret from environment variables.
- Configure HttpOnly cookies.
- Configure SameSite cookie protection.
- Use Secure cookies in HTTPS production.
- Regenerate the session after successful login.
- Destroy the session on logout.
- Prevent session fixation.
- Validate and sanitize user inputs.
- Continue using parameterized SQL queries.
- Do not expose password hashes in rendered views.
- Add CSRF protection for state-changing forms.
- Avoid leaking sensitive error details.

### 6. Suggested Project Structure

Preserve the existing structure and add only necessary files.

Potential additions:

- models/userModel.js
- controllers/authController.js
- routes/authRoutes.js
- middleware/authMiddleware.js
- views/signup.ejs
- views/login.ejs

Modify existing task model, controller, routes, views, database configuration and CSS only where necessary.

### 7. New Routes

| Method | Route   | Purpose                    |
| ------ | ------- | -------------------------- |
| GET    | /signup | Registration page          |
| POST   | /signup | Register user              |
| GET    | /login  | Login page                 |
| POST   | /login  | Authenticate user          |
| POST   | /logout | Logout                     |
| GET    | /tasks  | Authenticated user's tasks |

Keep the existing Create, Read, Update and Delete task routes. Protect them with authentication and ownership checks.

### 8. UI Requirements

- Add Login and Signup pages.
- Add Logout button.
- Display the logged-in user's name.
- Add a simple authenticated dashboard.
- Preserve the existing Task Manager design.
- Keep the UI responsive.
- Do not redesign unrelated pages.

### 9. Implementation Strategy

Work phase by phase.

Phase 09A — Database migration and users table.

Phase 09B — User registration and password hashing.

Phase 09C — Login, logout and session management.

Phase 09D — Authentication middleware and route protection.

Phase 09E — User-specific task ownership and CRUD isolation.

Phase 09F — UI integration and validation.

Phase 09G — Security testing, regression testing and documentation.

Do not implement all phases in one operation. Complete and report each phase before proceeding.

### 10. Mandatory Testing

Test the following:

1. User registration works.
2. Duplicate email registration is rejected.
3. Password is stored as a hash.
4. Valid login works.
5. Invalid login is rejected.
6. Logout destroys the session.
7. Unauthenticated users cannot access task routes.
8. User A sees only User A's tasks.
9. User B sees only User B's tasks.
10. User A cannot edit User B's task.
11. User A cannot delete User B's task.
12. Existing task CRUD functionality remains operational.
13. Data persists after server restart.
14. Database migration preserves legacy task data.
15. SQL injection and unauthorized ID manipulation are tested.
16. CSRF protection is tested.
17. Existing application behavior does not regress.

### 11. Strict Development Rules

- First perform a read-only audit of the existing project.
- Understand the existing database schema and seed mechanism.
- Do not overwrite unrelated changes.
- Do not introduce React or REST APIs.
- Do not add unnecessary dependencies.
- Do not create unnecessary architecture or extra tables.
- Do not delete existing task data.
- Keep SQL queries inside model files.
- Keep controllers responsible for request handling.
- Keep routes clean.
- Use environment variables for secrets.
- Test every phase before moving forward.

### 12. Final Deliverables

After implementation, provide:

1. Files created.
2. Files modified.
3. Database migration details.
4. Authentication flow explanation.
5. Authorization and task ownership explanation.
6. Security measures implemented.
7. Tests executed and actual results.
8. Known limitations.
9. Updated README.md.
10. Final project structure.

**Definition of Done:**

The application must support multiple registered users, secure login/logout, session-based authentication, and strict user-specific task isolation while preserving the original CRUD functionality and existing task records.
