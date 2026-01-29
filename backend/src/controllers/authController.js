const jwt = require('jsonwebtoken');
const pool = require('../config/db');
const { comparePassword } = require('../utils/passwordUtils');

function createToken(payload) {
  return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '1h' });
}

async function fetchUserById(userId) {
  const query = 'SELECT user_id, password_hash, role, status FROM users WHERE user_id = $1 LIMIT 1';
  const { rows } = await pool.query(query, [userId]);
  return rows[0];
}

async function userLogin(req, res) {
  try {
    const { user_id: userId, password } = req.body;
    if (!userId || !password) {
      return res.status(400).json({ message: 'user_id and password are required' });
    }

    const user = await fetchUserById(userId);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (user.role !== 'user') {
      return res.status(403).json({ message: 'Invalid credentials' });
    }

    if (user.status && user.status !== 'active') {
      return res.status(403).json({ message: 'Account is not active' });
    }

    const isValid = await comparePassword(password, user.password_hash);
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = createToken({ id: user.user_id, role: user.role });
    return res.status(200).json({
      token,
      user: {
        user_id: user.user_id,
        role: user.role,
        status: user.status,
      },
    });
  } catch (err) {
    console.error('[authController] userLogin error', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

async function adminLogin(req, res) {
  try {
    const { user_id: userId, password } = req.body;
    if (!userId || !password) {
      return res.status(400).json({ message: 'user_id and password are required' });
    }

    const user = await fetchUserById(userId);
    if (!user) {
      return res.status(404).json({ message: 'Admin not found' });
    }

    if (user.role !== 'admin') {
      return res.status(403).json({ message: 'Invalid admin credentials' });
    }

    const isValid = await comparePassword(password, user.password_hash);
    if (!isValid) {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    const token = createToken({ id: user.user_id, role: user.role });
    return res.status(200).json({
      token,
      admin: {
        user_id: user.user_id,
        role: user.role,
        status: user.status,
      },
    });
  } catch (err) {
    console.error('[authController] adminLogin error', err);
    return res.status(500).json({ message: 'Internal server error' });
  }
}

module.exports = {
  userLogin,
  adminLogin,
};
