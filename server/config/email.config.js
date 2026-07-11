const nodemailer = require('nodemailer');

const transporter = nodemailer.createTransport({
    host: "sandbox.smtp.mailtrap.io",
    port: 2525,
    secure: process.env.NODE_ENV !== 'dev', // use STARTTLS (upgrade connection to TLS after connecting)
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