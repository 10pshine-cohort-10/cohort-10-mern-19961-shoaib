# cohort-10-mern-19961-shoaib

Cohort 10 — MERN (Node.js + React.js) assignment for Shoaib Ahmed Abbasi.

# Notes App — Backend

A RESTful Notes API built with Node.js, Express 5, TypeScript, and PostgreSQL. It provides user authentication and note management with user-specific data access.

## Tech Stack

- Node.js
- Express 5
- TypeScript
- PostgreSQL
- `pg` (node-postgres)
- Pino (logging)
- bcrypt (password hashing)
- JSON Web Tokens (JWT)
- cookie-parser
- CORS

## Prerequisites

Make sure the following are installed:

- Node.js
- PostgreSQL
- npm
- Git

## Backend Setup

### 1. Clone the Repository

```bash
git clone https://github.com/shoaibabbasi-dev/cohort-10-mern-19961-shoaib.git
cd cohort-10-mern-19961-shoaib/backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Create the Database

Create a PostgreSQL database named `notes_app`.

```sql
CREATE DATABASE notes_app;
```

### 4. Apply the Database Schema

Connect to the `notes_app` database and execute the SQL files in the following order:

1. `database/schema.sql`
2. `database/triggers.sql`

Using `psql`:

```bash
psql -U postgres -d notes_app -f database/schema.sql
psql -U postgres -d notes_app -f database/triggers.sql
```

### 5. Configure Environment Variables

Create a `.env` file inside the `backend` directory using `.env.example` as a reference.

```env
PORT=3000

DATABASE_URL=postgresql://postgres:YOUR_PASSWORD@localhost:5432/notes_app

NODE_ENV=development
LOG_LEVEL=info

JWT_SECRET=YOUR_SECRET
JWT_EXPIRES_IN=15m

FRONTEND_URL=http://localhost:5173
```

Replace:

- `YOUR_PASSWORD` with your local PostgreSQL password.
- `YOUR_SECRET` with a strong secret value for JWT signing.

**Important:** Never commit your actual `.env` file or expose database credentials or JWT secrets.

### Authentication Session Configuration

- `JWT_EXPIRES_IN` controls the expiration time of the JWT access token.
- The access-token cookie has a fixed lifetime of 15 minutes (`maxAge`).
- Therefore, the browser session expires after 15 minutes, even if the JWT is configured to remain valid for longer.

### 6. Run the Backend

Start the development server:

```bash
npm run dev
```

Build the TypeScript project:

```bash
npm run build
```

Start the production build:

```bash
npm start
```

The API runs at:

`http://localhost:3000`

## API Endpoints

### Health Check

| Method | Endpoint  | Description      |
| ------ | --------- | ---------------- |
| GET    | `/health` | Check API status |

### User Authentication

| Method | Endpoint            | Description         |
| ------ | ------------------- | ------------------- |
| POST   | `/api/users/signup` | Register a new user |
| POST   | `/api/users/login`  | Log in a user       |
| POST   | `/api/users/logout` | Log out a user      |

### Notes

| Method | Endpoint         | Description                    |
| ------ | ---------------- | ------------------------------ |
| GET    | `/api/notes`     | Get authenticated user's notes |
| POST   | `/api/notes`     | Create a note                  |
| GET    | `/api/notes/:id` | Get a note by ID               |
| PUT    | `/api/notes/:id` | Update a note                  |
| DELETE | `/api/notes/:id` | Delete a note                  |

**Note:** All notes endpoints require authentication. Users can only access and manage their own notes.

## Project Structure

```text
backend/
├── database/
│   ├── schema.sql
│   └── triggers.sql
├── src/
│   ├── config/
│   │   ├── db.ts
│   │   └── logger.ts
│   ├── controllers/
│   │   ├── note.controller.ts
│   │   └── user.controller.ts
│   ├── middleware/
│   │   ├── auth.middleware.ts
│   │   └── error.middleware.ts
│   ├── repositories/
│   │   ├── note.repository.ts
│   │   └── user.repository.ts
│   ├── routes/
│   │   ├── note.routes.ts
│   │   └── user.routes.ts
│   ├── services/
│   │   ├── note.service.ts
│   │   └── user.service.ts
│   ├── utils/
│   │   └── app-error.ts
│   ├── app.ts
│   └── server.ts
├── .env.example
├── .gitignore
├── package.json
└── tsconfig.json
```

## Features

- User registration and login.
- Secure password hashing using bcrypt.
- JWT-based authentication.
- HTTP-only authentication cookies.
- User-specific note management.
- Create, read, update, and delete notes.
- Input validation.
- Parameterized SQL queries to help prevent SQL injection.
- Centralized error handling.
- Application and HTTP request logging using Pino.
- PostgreSQL foreign key constraints and cascading deletion.
- Automatic `updated_at` timestamp management through database triggers.

## Security and Error Handling

- Passwords are hashed before being stored in the database.
- JWT authentication protects private API endpoints.
- HTTP-only cookies are used for authentication tokens.
- Database queries use parameterized SQL.
- Users cannot access or modify notes belonging to other users.
- Errors are handled through centralized application error handling.
- Sensitive authentication information is excluded from request logging.

## Author

**Shoaib Ahmed Abbasi**

GitHub: [shoaibabbasi-dev](https://github.com/shoaibabbasi-dev)
