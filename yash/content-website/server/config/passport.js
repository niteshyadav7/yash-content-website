import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { Strategy as GitHubStrategy } from "passport-github2";
import User from "../models/user.model.js";
import dotenv from "dotenv";
dotenv.config();
// Google
passport.use(
  new GoogleStrategy(
    {
      clientID: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      callbackURL: "/api/auth/google/callback",
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let user = await User.findOne({ email: profile.emails[0].value });
        if (!user) {
          user = await User.create({
            fullName: profile.displayName,
            email: profile.emails[0].value,
            isVerified: true,
            provider: "google",
            providerId: profile.id,
            avatar: profile.photos?.[0]?.value || "",
          });
        }
        done(null, user);
      } catch (err) {
        done(err, null);
      }
    }
  )
);

passport.use(
  new GitHubStrategy(
    {
      clientID: process.env.GITHUB_CLIENT_ID,
      clientSecret: process.env.GITHUB_CLIENT_SECRET,
      callbackURL: "http://localhost:8080/api/auth/github/callback", // ✅ full URL is safer
      scope: ["user:email"],
    },
    async (accessToken, refreshToken, profile, done) => {
      try {
        let email =
          profile.emails && profile.emails.length > 0
            ? profile.emails[0].value
            : null;

        // ✅ If email is not in profile, fetch manually using the GitHub API
        if (!email) {
          const { data: emails } = await axios.get(
            "https://api.github.com/user/emails",
            {
              headers: { Authorization: `token ${accessToken}` },
            }
          );

          const primaryEmail = emails.find((e) => e.primary && e.verified);
          email = primaryEmail ? primaryEmail.email : null;
        }

        // ✅ Still no email? Generate a fallback placeholder
        if (!email) {
          email = `${profile.id}@github.temp`;
        }

        let user = await User.findOne({ email });
        if (!user) {
          user = await User.create({
            fullName: profile.displayName || profile.username,
            email,
            isVerified: true,
            provider: "github",
            providerId: profile.id,
            avatar: profile.photos?.[0]?.value || "",
          });
        }

        done(null, user);
      } catch (err) {
        console.error("GitHub OAuth error:", err);
        done(err, null);
      }
    }
  )
);

passport.serializeUser((user, done) => done(null, user._id));
passport.deserializeUser(async (id, done) => {
  const user = await User.findById(id);
  done(null, user);
});
