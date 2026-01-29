-- Database bootstrap for local development
-- Run with: psql -U postgres -f database/schema.sql

DO $$
BEGIN
   IF NOT EXISTS (SELECT FROM pg_database WHERE datname = 'b2b_login_db') THEN
      PERFORM pg_catalog.pg_create_db('b2b_login_db');
   END IF;
END
$$;

\connect b2b_login_db;

CREATE TABLE IF NOT EXISTS users (
  user_id VARCHAR(255) PRIMARY KEY,
  password_hash TEXT NOT NULL,
  role VARCHAR(50) NOT NULL DEFAULT 'user',
  status VARCHAR(50) NOT NULL DEFAULT 'active',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
