const cloudinary = require("../config/cloudinary.config");

const streamifier = require("streamifier");

const uploadToCloudinary = (buffer, folder) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream({ folder }, (err, result) => {
            if (err) {
                reject(err);
            } else {
                resolve(result);
            };
        });

        streamifier.createReadStream(buffer).pipe(stream);
    });
};

module.exports = uploadToCloudinary;
