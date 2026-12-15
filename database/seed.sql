-- Seed data. config/db.js runs this file only when the tasks table is
-- completely empty (a fresh database, or after every task was deleted).
-- The NOT EXISTS guards keep the file safe if it is run manually against
-- a database that already has matching titles.
INSERT INTO tasks (title, description)
SELECT 'Learn Node.js', 'Understand Node.js fundamentals.'
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'Learn Node.js');

INSERT INTO tasks (title, description)
SELECT 'Practice Express', 'Build server-side applications using Express.js.'
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'Practice Express');

INSERT INTO tasks (title, description)
SELECT 'Learn EJS', 'Understand server-side templating with EJS.'
WHERE NOT EXISTS (SELECT 1 FROM tasks WHERE title = 'Learn EJS');
