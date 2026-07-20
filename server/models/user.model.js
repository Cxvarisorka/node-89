const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const crypto = require('crypto');


// With Schema we are defining object structure (what fields and types should object conatin)
const userSchema = new mongoose.Schema({
    fullname: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    password: {
        type: String,
        required: [function () { return this.provider === "local" }, "Password is required!"],
        select: false
    },
    isVerified: {
        type: Boolean,
        default: false
    },
    verificationToken: {
        type: String
    },
    verificationTokenExpires: {
        type: Date
    },
    role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    },
    provider: {
        type: String,
        enum: ["local", "google"],
        default: "local"
    },
    googleId: {
        type: String,
        unique: true,
        sparse: true
    },
    isPhoneVerified: {
        type: Boolean,
        default: false
    },
    phoneVerificationCode: {
        type: String
    },
    phone: {
        type: String,
        unique: true,
        required: true,
        trim: true,
        match: [/^\+[1-9]\d{7,14}$/, "Invalid phone number"]
    }
}, {
    timestamps: true
});

// Before account object is saved hash password
// presave - დასეივებამდე

// presave will run everytime when documents has been updated even if password is not changed
userSchema.pre('save', async function() {
    if(!this.isModified('password')) return;
    this.password = await bcrypt.hash(this.password, 10);
});

// We can create our own methods on schema
// Candidate password is password which is enetered during login process
userSchema.methods.comparePasswords = async function(candidate) {
    return await bcrypt.compare(candidate, this.password);
};

userSchema.methods.createVerificationToken = async function () {
    const rawToken = crypto.randomBytes(32).toString("hex");

    this.verificationToken = crypto
        .createHash("sha256")
        .update(rawToken)
        .digest("hex");

    this.verificationTokenExpires = Date.now() + process.env.VERIFICATION_TOKEN_TTL_HOURS * 60 * 60 * 1000;

    await this.save();

    return rawToken;
};

userSchema.methods.createPhoneVerificationCode = async function() {
    const code = crypto.randomInt(0, 10000).toString();

    this.phoneVerificationCode = code;

    await this.save();

    return code;
}

// Model is object which can be used to manipulate collection
const User = mongoose.model('User', userSchema);

module.exports = User;