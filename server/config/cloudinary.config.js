// Modules
const cloudinary = require("cloudinary").v2;
const dotenv = require("dotenv");

// Injecting env variablse from .env file in process.env object
dotenv.config();

cloudinary.config({
    cloud_name: process.env.CLOUD_NAME,
    api_key: process.env.CLOUD_API_KEY,
    api_secret: process.env.CLOUD_API_SECRET
});

module.exports = cloudinary;
