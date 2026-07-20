const nodemailer = require('nodemailer');
const dotenv = require('dotenv');

dotenv.config();

const transporter = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    secure: false, // port 2525 uses STARTTLS: connect in plaintext, then upgrade to TLS
    auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
    },
});

const sendMail = async (to, subject, text) => {
    try {
        await transporter.sendMail({
            from: '"gotours" <noreply@gotours.com>',
            to,
            subject,
            html: text
        });
    } catch(err) {
        console.log(err);
    }
};

module.exports = sendMail;