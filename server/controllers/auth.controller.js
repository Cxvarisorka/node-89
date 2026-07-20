const sendMail = require("../config/email.config");
const User = require("../models/user.model");
const AppError = require("../utils/appError.util");
const catchAsync = require("../utils/catchAsync.util");
const crypto = require('crypto');
const jwt = require('jsonwebtoken');
const sendSMS = require("../utils/sendSMS.util");

// Sign token
const signToken = (user) => {
    return jwt.sign({id: user._id}, process.env.JWT_SECRET, {
        expiresIn: process.env.JWT_EXPIRES_IN
    });
};

// Calls signToken and returns token in cookie section with json user object
const createSendToken = (user, res, statusCode) => {
    const token = signToken(user);

    const isProd = process.env.NODE_ENV !== 'dev';

    res.cookie('jwt', token, {
        maxAge: process.env.COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000,
        secure: isProd,
        sameSite: isProd ? 'Strict' : 'None',
        httpOnly: true
    });

    res.status(statusCode).json({
        status: "success",
        message: "Succesfully logged in!",
        data: {
            user
        }
    });
};

// POST /register (Creates new account)
const register = catchAsync(async (req, res, next) => {
    const { fullname, email, password, phone } = req.body;

    if(!fullname || !email || !password || !phone) {
        return next(new AppError("Fullname, email, phone and password all required!", 400));
    }

    const user = await User.create({fullname, email, password, phone});

    // 1) first we create unique token for verification which will be assigned to user model during creation of token
    const token = await user.createVerificationToken();

    // 2) second we create verification url, which if clicked will verify email
    // a) request will be sent to our server with token
    const verificationUrl = `${process.env.SERVER_URL}/api/auth/verify-email/${token}`;

    // 3) wlastly we will send verification url to email

    // we will create message like html
    const html = `
        <a href=${verificationUrl}>Click this to verify email</a>
    `
    await sendMail(email, "Verification", html);

    // Send sms code to phone number

    // 1) Generate code which is 4 digit
    const code = await user.createPhoneVerificationCode();

    // 2) Send code to phone number
    await sendSMS(phone, `Your verification code ${code}`);
        
    res.status(201).json({
        status: "success",
        message: "Account succesfully created!"
    });
});

// POST /login (Logins account)
const login = catchAsync(async (req, res, next) => {
    const { email, password } = req.body;

    const user = await User.findOne({email}).select("+password");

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

    createSendToken(user, res, 200);
});

// GET /verify-email
const verifyEmail = catchAsync(async (req, res, next) => {
    const { token } = req.params;

    if(!token) {
        return next(new AppError("Token is required!", 400));
    }

    const hashToken = crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
    
    const user = await User.findOne({verificationToken: hashToken});

    if(!user) {
        return next(new AppError("Token is invalid!", 400));
    }

    if(user.verificationTokenExpires < new Date()) {
        return next(new AppError("Token expired! Please verify again!", 400));
    }

    user.isVerified = true;
    user.verificationToken = undefined;

    await user.save();

    res.status(200).json({
        status: "success",
        message: "Email is verified!"
    });
});

const googleCallback = catchAsync(async (req, res, next) => {
    const token = signToken(req.user);

    const isProd = process.env.NODE_ENV !== 'dev';

    res.cookie('jwt', token, {
        maxAge: process.env.COOKIE_EXPIRES_IN * 24 * 60 * 60 * 1000,
        secure: isProd,
        sameSite: isProd ? 'Strict' : 'None',
        httpOnly: true
    });

    res.redirect(process.env.CLIENT_URL);
});

// verifyCode

module.exports = { register, login, verifyEmail, googleCallback };
