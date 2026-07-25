// Modules

// Senrty int file import
require('./config/sentry.config.js');

// Third party modules
const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Sentry = require("@sentry/node");
const cookieParser = require('cookie-parser');
const passport = require("passport");
const path = require('path');

// Internal modules
const globalErrorHandler = require('./controllers/error.controller');

// Routers
const authRouter = require('./routers/auth.router');
const toursRouter = require('./routers/tour.router.js');

// Load sensitive variables from .env file to process.env
dotenv.config();

require("./config/passport.config.js");

// Server init
const app = express();

// Middlewares

// Static public images
app.use(express.static(path.join(__dirname, '/uploads')));

// ------------ Security middlewares ------------
app.use(cors());

// ------------ Helper middlewares ---------------
app.use(cookieParser());
app.use(express.json());

app.use(passport.initialize());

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
app.use('/api/tours', toursRouter)

// Test sentry
app.get("/debug-sentry", function mainHandler(req, res) {
    throw new Error("My first Sentry error!");
});

// Sentry error controller
Sentry.setupExpressErrorHandler(app);

// Global error handler
app.use(globalErrorHandler);

// Connect DB and then server
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("DB connected!");

        app.listen(process.env.PORT, () => {
            console.log("Server is running!");
        });
    })
    .catch(err => console.log(err));
