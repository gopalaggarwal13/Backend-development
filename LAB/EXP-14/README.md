# Experiment 14: PostgreSQL, MongoDB and JSONB

## Aim

To implement student data operations using a relational database and a document database, and to demonstrate PostgreSQL JSONB storage, querying and GIN indexing.

## Software required

- PostgreSQL and `psql`
- MongoDB Community Server and `mongosh`

## Files

- `postgresql.sql` — database and table creation, five sample records, CRUD operations, JSONB queries and a GIN index.
- `mongodb.js` — three student documents and retrieval queries.
- `screenshots/` — the original terminal screenshots captured while executing the experiment.

## PostgreSQL procedure

1. Open PostgreSQL while connected to the default `postgres` database.
2. Run `CREATE DATABASE studentmanagement;` from `postgresql.sql`.
3. Connect to the database with `\c studentmanagement`.
4. Run the remaining statements in `postgresql.sql`.

The SQL performs the following required operations:

- Creates the `students` table.
- Inserts five student records.
- Retrieves all records, CSE students and students enrolled from a specified date.
- Updates Aman Sharma's branch from ECE to AI/ML.
- Deletes Priya Singh's record.
- Adds a JSONB `profile` column.
- Extracts JSONB values with `->` and `->>`.
- Finds a record with the JSONB containment operator `@>`.
- Creates a GIN index on the JSONB column.

## MongoDB procedure

Run the script from this folder:

```bash
mongosh mongodb.js
```

The script selects the `studentmanagement` database, inserts three student documents, displays all documents and retrieves the two students whose branch is CSE. Run it against a fresh collection to avoid duplicate records.

## PostgreSQL and MongoDB comparison

| Aspect | PostgreSQL | MongoDB |
|---|---|---|
| Data model | Relational tables with rows and columns | Collections containing JSON-like documents |
| Structure | Defined table schema | Flexible document structure |
| Identifier | `id` primary key | Automatically generated `_id` |
| Query style | SQL statements | MongoDB document queries |
| Flexible data | JSONB columns support nested data | Nested document data is native |
| Index used in this experiment | GIN index on JSONB | No additional index required by the lab |

## Execution evidence

### PostgreSQL CRUD operations

Five rows were inserted, filters returned the expected CSE and date-based results, one row was updated and one row was deleted.

![PostgreSQL CRUD terminal output](screenshots/01-postgresql-crud.png)

### MongoDB connection and commands

MongoDB was opened locally and the `studentmanagement` database was selected before entering the insertion and retrieval commands.

![MongoDB connection and commands](screenshots/02-mongodb-connection-and-commands.png)

### MongoDB insertion and query results

The insertion was acknowledged, all three documents were displayed and the CSE query returned Gopal Aggarwal and Rahul Verma.

![MongoDB insertion and query output](screenshots/03-mongodb-insert-query.png)

### PostgreSQL JSONB and GIN index

The profile was stored as JSONB, its nested values were retrieved, the containment query matched the expected row and the GIN index was created successfully.

![PostgreSQL JSONB and GIN index output](screenshots/04-jsonb-indexing.png)

## Result

Student data operations were completed successfully in PostgreSQL and MongoDB. PostgreSQL JSONB storage, JSON operators, containment querying and GIN indexing were also demonstrated successfully.
