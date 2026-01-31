const express = require('express');
const router = express.Router();

const authController = require('../Controller/authcontroller');

router.post('/login', authController.login);

module.exports = router;