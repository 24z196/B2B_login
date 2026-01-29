const express = require('express');
const { createUser, listUsers } = require('../controllers/adminController');
const { verifyToken, requireAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.use(verifyToken, requireAdmin);

router.post('/api/admin/create-user', createUser);
router.get('/api/admin/users', listUsers);

module.exports = router;
