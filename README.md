# Task Manager API

A small REST API for creating, listing, reading, updating, and deleting tasks stored in MongoDB.

## Stack and features

Node.js (ES modules), Express, Mongoose, dotenv, and CORS. Task routes use an async wrapper and shared error handling; updates run schema validators.

## Setup

Install dependencies with `npm install`. Create `.env` with `MONGO_URL` and optional `PORT` (defaults to `3000`), then run `npm start`. Keep `.env` private and out of version control.

## Endpoints

| Method | Route | Purpose |
|---|---|---|
| GET, POST | `/api/v1/tasks` | List tasks / create a task |
| GET, PATCH, DELETE | `/api/v1/tasks/:id` | Read / update / delete one task |

## Structure

`app.js` configures the server; `routes/tasks.js` defines routes; `controllers/tasks.js` implements CRUD; `models/Task.js` defines the schema; `db/connect.js` opens MongoDB; `middleware/` and `errors/` provide shared error handling.

No automated test suite is configured; the `npm test` script is a placeholder.
