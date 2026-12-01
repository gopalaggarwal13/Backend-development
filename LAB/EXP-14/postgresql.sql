-- Experiment 14: PostgreSQL CRUD, JSONB queries, and GIN indexing
-- Run the CREATE DATABASE statement while connected to the default postgres database,
-- then connect to studentmanagement before running the remaining statements.

CREATE DATABASE studentmanagement;

-- In psql, connect to the new database with:
-- \c studentmanagement

CREATE TABLE students (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    branch VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    enrollment_date DATE NOT NULL
);

INSERT INTO students (name, branch, email, enrollment_date)
VALUES
    ('Gopal Aggarwal', 'CSE', 'gopal@example.com', '2024-08-01'),
    ('Aman Sharma', 'ECE', 'aman@example.com', '2023-08-10'),
    ('Rahul Verma', 'CSE', 'rahul@example.com', '2024-07-15'),
    ('Priya Singh', 'ME', 'priya@example.com', '2023-09-12'),
    ('Arjun Gupta', 'CSE', 'arjun@example.com', '2025-08-05');

-- Read all student records.
SELECT * FROM students;

-- Read students from the CSE branch.
SELECT * FROM students
WHERE branch = 'CSE';

-- Read students enrolled on or after 1 February 2024.
SELECT * FROM students
WHERE enrollment_date >= '2024-02-01';

-- Update a student's branch.
UPDATE students
SET branch = 'AI/ML'
WHERE email = 'aman@example.com';

SELECT * FROM students;

-- Delete a student record.
DELETE FROM students
WHERE email = 'priya@example.com';

SELECT * FROM students;

-- Add and query flexible JSONB data.
ALTER TABLE students ADD COLUMN profile JSONB;

UPDATE students
SET profile = '{"skills": ["python", "sql"], "clubs": {"coding": true}}'
WHERE email = 'gopal@example.com';

SELECT name, profile FROM students;

SELECT profile -> 'skills'
FROM students
WHERE email = 'gopal@example.com';

SELECT profile ->> 'clubs'
FROM students
WHERE email = 'gopal@example.com';

SELECT * FROM students
WHERE profile @> '{"clubs": {"coding": true}}';

-- Create a GIN index for JSONB containment queries.
CREATE INDEX idx_students_profile
ON students USING GIN (profile);
