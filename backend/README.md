# B2B Auth Backend

Production-grade authentication backend for a B2B SaaS application using Node.js, Express, PostgreSQL, and JWT.

## Tech Stack
- Node.js (Express)
- PostgreSQL
- pg
- bcrypt
- jsonwebtoken (JWT)
- dotenv
- cors

## Prerequisites
- Node.js 18+
- PostgreSQL 14+

## Setup
1. Clone or open the repository root.
2. Install dependencies:
   ```bash
   cd backend
   npm install
   ```
3. Create the database and table via `psql` (from repo root):
   ```bash
   psql -U postgres -f database/schema.sql
   ```
4. Configure environment variables by copying `.env.example` to `.env` and filling values.

## Environment Variables
- `PORT` — default `5000`
- `DATABASE_URL` — full Postgres connection string
- `JWT_SECRET` — strong secret for signing tokens

## Running
- Development: `npm run dev`
- Production: `npm start`

Server runs on `http://localhost:5000` by default.

## API Endpoints
- POST `/api/auth/user-login` — User login (body: `{ user_id, password }`).
- POST `/api/auth/admin-login` — Admin login (body: `{ user_id, password }`).
- POST `/api/admin/create-user` — Create user (requires admin JWT; body: `{ user_id, password, role?, status? }`).
- GET `/api/admin/users` — List users (requires admin JWT).

## Notes
- Passwords are hashed with bcrypt (10 rounds).
- JWT tokens expire in 1 hour and include `id` and `role` in the payload.
- Admin routes enforce role-based access via middleware.
