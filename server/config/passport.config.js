const passport = require("passport");
const User = require("../models/user.model");
const GoogleStrategy = require("passport-google-oauth20").Strategy;

passport.use(
    new GoogleStrategy(
        {
            clientID: process.env.GOOGLE_CLIENT_ID,
            clientSecret: process.env.GOOGLE_CLIENT_SECRET,

            callbackURL: process.env.GOOGLE_CALLBACK_URL
        },
        async (accessToken, refreshToken, profile, done) => {
            try {
                let user = await User.findOne({ googleId: profile.id });
                
                if (!user) {
                    user = await User.findOne({ email: profile.emails[0].value });

                    if (!user) {
                        user = await User.create({
                            fullname: profile.displayName,
                            googleId: profile.id,
                            email: profile.emails[0].value,
                            provider: "google",
                            isVerified: true
                        });
                    } else {
                        user.provider = "google";
                        user.googleId = profile.id;

                        await user.save();
                    };
                };

                done(null, user);
            } catch (err) {
                done(err)
            }
        }
    )
);
