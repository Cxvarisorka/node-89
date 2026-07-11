const sendMail = require("../config/email.config");
const User = require("../models/user.model");
const AppError = require("../utils/appError.util");
const catchAsync = require("../utils/catchAsync.util");

// POST /register (Creates new account)
const register = catchAsync(async (req, res, next) => {
    const { fullname, email, password } = req.body;

    if(!fullname || !email || !password) {
        return next(new AppError("Fullname, email and password all required!", 400));
    }

    const user = await User.create({fullname, email, password});

    // 1) first we create unique token for verification which will be assigned to user model during creation of token
    const token = user.createVerificationToken();

    // 2) second we create verification url, which if clicked will verify email
    // a) request will be sent to our server with token
    const verificationUrl = `${process.env.SERVER_URL}/api/auth/verify-email/${token}`;
        
    res.status(201).json({
        status: "success",
        message: "Account succesfully created!"
    })
});

// 1) module nodemailer
// 2) email service

// POST /login (Logins account)
const login = catchAsync(async (req, res, next) => {
    const { email, password } = req.body;

    const user = await User.findOne({email});

    if(!user) {
        return next(new AppError("Credentials is incorrect!", 400));
    }

    if(!(await user.comparePasswords(password))){
        return next(new AppError("Credentials is incorrect!", 400));
    }

    if(!user.isVerified){
        return next(new AppError("Please verify your email!", 400));
    }

    user.password = undefined;

    res.status(200).json({
        status: "success",
        message: "Succesfully logged in!",
        data: {
            user
        }
    });
});

module.exports = { register, login };
