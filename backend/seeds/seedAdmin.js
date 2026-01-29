require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const pool = require('../src/config/db');
const { hashPassword } = require('../src/utils/passwordUtils');

async function seedAdmin() {
  const userId = 'admin1';
  const password = 'AdminPass123!';
  const role = 'admin';
  const status = 'active';

  const client = await pool.connect();
  try {
    const passwordHash = await hashPassword(password);
    await client.query('BEGIN');
    await client.query(
      `
      INSERT INTO users (user_id, password_hash, role, status)
      VALUES ($1, $2, $3, $4)
      ON CONFLICT (user_id)
      DO UPDATE SET password_hash = EXCLUDED.password_hash, role = EXCLUDED.role, status = EXCLUDED.status
      `,
      [userId, passwordHash, role, status]
    );
    await client.query('COMMIT');
    console.info('[seedAdmin] Admin user ensured:', userId);
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('[seedAdmin] Error seeding admin', err);
  } finally {
    client.release();
    await pool.end();
  }
}

seedAdmin();
