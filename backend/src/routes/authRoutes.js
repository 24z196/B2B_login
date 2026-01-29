const express = require('express');
const { userLogin, adminLogin } = require('../controllers/authController');

const router = express.Router();

router.post('/api/auth/user-login', userLogin);
router.post('/api/auth/admin-login', adminLogin);

module.exports = router;
