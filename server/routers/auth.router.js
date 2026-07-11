const express = require('express');
const { register, login, verifyEmail } = require('../controllers/auth.controller');

const authRouter = express.Router();

authRouter.post('/register', register);
authRouter.post('/login', login);

authRouter.get('/verify-email/:token', verifyEmail)

module.exports = authRouter;