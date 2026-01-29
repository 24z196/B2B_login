const pool = require('../config/db');
const { hashPassword } = require('../utils/passwordUtils');

const ALLOWED_ROLES = ['user', 'admin'];

async function createUser(req, res) {
  const client = await pool.connect();
  try {
    const { user_id: userId, password, role = 'user', status = 'active' } = req.body;

    if (!userId || typeof userId !== 'string' || !password) {
      return res.status(400).json({ message: 'user_id and password are required' });
    }

    if (!ALLOWED_ROLES.includes(role)) {
      return res.status(400).json({ message: 'Invalid role provided' });
    }

    const passwordHash = await hashPassword(password);

    await client.query('BEGIN');

    const existing = await client.query('SELECT 1 FROM users WHERE user_id = $1', [userId]);
    if (existing.rowCount > 0) {
      await client.query('ROLLBACK');
      return res.status(409).json({ message: 'User already exists' });
    }

    const insertQuery = `
      INSERT INTO users (user_id, password_hash, role, status)
      VALUES ($1, $2, $3, $4)
      RETURNING user_id, role, status, created_at
    `;
    const { rows } = await client.query(insertQuery, [userId, passwordHash, role, status]);

    await client.query('COMMIT');

    return res.status(201).json({ user: rows[0] });
  } catch (err) {
    await client.query('ROLLBACK');
    console.error('[adminController] createUser error', err);
    return res.status(500).json({ message: 'Internal server error' });
  } finally {
    client.release();
  }
}

async function listUsers(_req, res) {
  try {
    const query = 'SELECT user_id, created_at, status FROM users ORDER BY created_at DESC';
    const { rows } = await pool.query(query);
    return res.status(200).json({ users: rows });
  } catch (err) {
    console.error('[adminController] listUsers error', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

module.exports = {
  createUser,
  listUsers,
};
