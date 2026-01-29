require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const pool = require('../src/config/db');
const { hashPassword } = require('../src/utils/passwordUtils');

async function upsertUser(client, userId, password, role = 'user', status = 'active') {
  const passwordHash = await hashPassword(password);
  await client.query(
    `INSERT INTO users (user_id, password_hash, role, status)
     VALUES ($1, $2, $3, $4)
     ON CONFLICT (user_id)
     DO UPDATE SET password_hash = EXCLUDED.password_hash, role = EXCLUDED.role, status = EXCLUDED.status`,
    [userId, passwordHash, role, status]
  );
}

async function main() {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await upsertUser(client, 'admin1', 'AdminPass123!', 'admin', 'active');
    await upsertUser(client, 'user1', 'UserPass123!', 'user', 'active');
    await client.query('COMMIT');
    console.info('[seedUsers] admin1 and user1 ensured');
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('[seedUsers] error', err);
  } finally {
    client.release();
    await pool.end();
  }
}

main();
