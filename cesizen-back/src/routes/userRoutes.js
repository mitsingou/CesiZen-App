const express = require('express');
const { register, login, getProfile } = require('../controllers/userController');
const router = express.Router();

router.post('/register', register);
router.post('/login', login);
router.get('/profile', getProfile);  // temporaire sans auth

module.exports = router;