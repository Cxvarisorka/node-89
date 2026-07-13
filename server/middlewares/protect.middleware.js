const User = require("../models/user.model");
const AppError = require("../utils/appError.util");
const jwt = require('jsonwebtoken');

// Middleware function to verify tokens
const protect = async (req, res, next) => {
    try {
        const token = req.cookies?.jwt;

        if (!token) {
            return next(new AppError("Auth is required!", 401));
        }

        const payload = jwt.verify(token, process.env.JWT_SECRET, { algorithms: ['HS256'] });

        const user = await User.findById(payload.id).select('-password');

        if (!user) {
            return next(new AppError("Token invalid!", 401));
        }

        // once passwordChangedAt exists on the model:
        // if (user.passwordChangedAt && payload.iat * 1000 < user.passwordChangedAt.getTime()) {
        //     return next(new AppError("Password was changed. Please log in again.", 401));
        // }

        req.user = user;
        next();
    } catch (err) {
        if (err.name === 'TokenExpiredError') {
            return next(new AppError("Token expired! Please log in again.", 401));
        }
        return next(new AppError("Token invalid!", 401));
    }
};

// Role controller
const allowedTo = (...roles) => {
    return (req, res, next) => {
        if(!roles.includes(req.user.role)){
            return next(new AppError("You dont have permission!", 401));
        }

        next();
    }
};


module.exports = { protect, allowedTo };