const express = require('express');
const { registration, login, logout, profile } = require('../controllers/auth.controller');
const router = express.Router();

router.post('/register', registration);
router.get('/profile', profile)
router.post('/login', login);
router.post('/logout', logout);



module.exports = router;