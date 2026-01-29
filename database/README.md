# Database

Database assets for the B2B Auth application.

## Prerequisites
- PostgreSQL 14+
- `psql` CLI available on PATH

## Bootstrap
From the repository root:
```bash
psql -U postgres -f database/schema.sql
```
This will create the `b2b_login_db` database (if absent) and the `users` table.

## Connection
The backend reads `DATABASE_URL` from `backend/.env`. Example:
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/b2b_login_db
```
Adjust credentials/host as needed.

## Schema
- `users`: `user_id` (PK), `password_hash`, `role`, `status`, `created_at`
