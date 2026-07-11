// Modules

// Senrty int file import
require('./config/sentry.config.js');

// Third party modules
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const authRouter = require('./routers/auth.router');
const Sentry = require("@sentry/node");

// Internal modules
const globalErrorHandler = require('./controllers/error.controller');

// Load sensitive variables from .env file to process.env
dotenv.config();

// Server init
const app = express();

// Middlewares

// ------------ Security middlewares ------------
app.use(cors());

// ------------ Helper middlewares ---------------
app.use(express.json());

// ------------ Monitoring middlewares -------------
app.use(morgan('dev'));

// Check server health
app.get('/health', (req, res) => {
    res.json({
        status: "success",
        message: "Server is running!"
    });
});

// Routers
app.use('/api/auth', authRouter);

// Test sentry
app.get("/debug-sentry", function mainHandler(req, res) {
    throw new Error("My first Sentry error!");
});

// Sentry error controller
Sentry.setupExpressErrorHandler(app);

// Global error handler
app.use(globalErrorHandler)

// Connect DB and then server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("DB connected!");

        app.listen(process.env.PORT, () => {
            console.log("Server is running!");
        });
    })
    .catch(err => console.log(err));
