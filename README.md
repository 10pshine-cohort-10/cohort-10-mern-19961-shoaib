# cohort-10-mern-19961-shoaib

Cohort 10 — MERN (NodeJS + ReactJS) assignment for Shoaib Ahmed Abbasi.

## Notes App — Backend

A RESTful Notes API built with Node.js, Express, TypeScript, and PostgreSQL.

### Tech Stack

- Node.js
- Express 5
- TypeScript
- PostgreSQL
- `pg` (node-postgres)
- Pino (logging)
- bcrypt (password hashing)

## Prerequisites

- Node.js
- PostgreSQL
- npm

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

Connect to the `notes_app` database and execute the SQL files in this order:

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
```

Replace `YOUR_PASSWORD` with your local PostgreSQL password.

**Important:** Never commit your `.env` file or expose database credentials.

### 6. Run the Backend

Development mode:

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

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | Check API status |

### User Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/users/signup` | Register a new user |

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
│   │   └── user.controller.ts
│   ├── repositories/
│   │   └── user.repository.ts
│   ├── routes/
│   │   └── user.routes.ts
│   ├── services/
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

## Notes

- Passwords are hashed using bcrypt before being stored.
- Database queries use parameterized SQL.
- User signup includes input validation and duplicate email handling.
- Errors are handled through centralized application error handling.
- Pino is used for application and HTTP request logging.
