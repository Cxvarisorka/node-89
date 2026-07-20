const express = require('express');
const { register, login, verifyEmail, googleCallback } = require('../controllers/auth.controller');
const passport = require("passport");

const authRouter = express.Router();

authRouter.post('/register', register);
authRouter.post('/login', login);

authRouter.get('/verify-email/:token', verifyEmail)

authRouter.get("/google", passport.authenticate("google", {  scope: ["profile", "email"] }));
authRouter.get("/google/callback", passport.authenticate("google", { session: false }), googleCallback);

module.exports = authRouter;