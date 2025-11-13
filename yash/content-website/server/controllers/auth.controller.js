// import User from "../models/user.model.js";
// import crypto from "crypto";
// import sendEmail from "../utils/sendEmail.js";
// import { hashPassword, comparePassword } from "../utils/hashUtils.js";
// import {
//   generateAccessToken,
//   generateRefreshToken,
//   verifyToken,
// } from "../utils/tokenUtils.js";

// // Helper: set auth cookies
// const setAuthCookies = (res, accessToken, refreshToken) => {
//   res.cookie("accessToken", accessToken, {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === "production",
//     sameSite: "strict",
//     maxAge: 15 * 60 * 1000,
//   });
//   res.cookie("refreshToken", refreshToken, {
//     httpOnly: true,
//     secure: process.env.NODE_ENV === "production",
//     sameSite: "strict",
//     maxAge: 7 * 24 * 60 * 60 * 1000,
//   });
// };

// // =============================
// // 🧠 Register
// // =============================
// export const register = async (req, res, next) => {
//   try {
//     const { fullName, email, password } = req.body;

//     if (!email || !password)
//       return res.status(400).json({ message: "Email and password required" });

//     const existingUser = await User.findOne({ email });
//     if (existingUser)
//       return res.status(400).json({ message: "Email already registered" });

//     const hashed = await hashPassword(password);

//     const verificationToken = crypto.randomBytes(32).toString("hex");
//     const verificationTokenExpires = Date.now() + 3600000;

//     const user = await User.create({
//       fullName,
//       email,
//       password: hashed,
//       verificationToken,
//       verificationTokenExpires,
//     });

//     const verifyUrl = `${process.env.CLIENT_URL}/verify-email/${verificationToken}`;
//     await sendEmail({
//       to: user.email,
//       subject: "Verify Your Email",
//       html: `<p>Click <a href="${verifyUrl}">here</a> to verify your email.</p>`,
//     });

//     res
//       .status(201)
//       .json({ message: "Registration successful. Please verify your email." });
//   } catch (error) {
//     next(error);
//   }
// };

// // =============================
// // 🔑 Login
// // =============================
// export const login = async (req, res, next) => {
//   try {
//     const { email, password } = req.body;
//     const user = await User.findOne({ email }).select("+password");

//     if (!user) return res.status(400).json({ message: "Invalid credentials" });

//     const isMatch = await comparePassword(password, user.password);
//     if (!isMatch)
//       return res.status(400).json({ message: "Invalid credentials" });
//     if (!user.isVerified)
//       return res.status(401).json({ message: "Please verify email first" });

//     const accessToken = generateAccessToken(user);
//     const refreshToken = generateRefreshToken(user);

//     setAuthCookies(res, accessToken, refreshToken);

//     user.lastLogin = new Date();
//     await user.save();

//     res.status(200).json({
//       message: "Login successful",
//       user: { id: user._id, email: user.email, role: user.role },
//     });
//   } catch (error) {
//     next(error);
//   }
// };

// // =============================
// // 🔁 Refresh Token
// // =============================
// export const refreshToken = async (req, res, next) => {
//   const token = req.cookies.refreshToken;
//   if (!token) return res.status(401).json({ message: "No refresh token" });

//   try {
//     const decoded = verifyToken(token, process.env.JWT_REFRESH_SECRET);
//     const accessToken = generateAccessToken({ _id: decoded.id });

//     res.cookie("accessToken", accessToken, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "strict",
//       maxAge: 15 * 60 * 1000,
//     });

//     res.status(200).json({ message: "Token refreshed" });
//   } catch (error) {
//     next(error);
//   }
// };

// // =============================
// // 🚪 Logout
// // =============================
// export const logout = (req, res) => {
//   res.clearCookie("accessToken");
//   res.clearCookie("refreshToken");
//   res.status(200).json({ message: "Logged out successfully" });
// };

// // =============================
// // 📧 Verify Email
// // =============================
// export const verifyEmail = async (req, res, next) => {
//   try {
//     const { token } = req.params;
//     const user = await User.findOne({
//       verificationToken: token,
//       verificationTokenExpires: { $gt: Date.now() },
//     });

//     if (!user)
//       return res.status(400).json({ message: "Invalid or expired token" });

//     user.isVerified = true;
//     user.verificationToken = undefined;
//     user.verificationTokenExpires = undefined;
//     await user.save();

//     res.status(200).json({ message: "Email verified successfully" });
//   } catch (error) {
//     next(error);
//   }
// };

// // =============================
// // 🔐 Forgot Password
// // =============================
// export const forgotPassword = async (req, res, next) => {
//   try {
//     const { email } = req.body;
//     const user = await User.findOne({ email });
//     if (!user) return res.status(400).json({ message: "User not found" });

//     const resetToken = crypto.randomBytes(32).toString("hex");
//     user.resetPasswordToken = resetToken;
//     user.resetPasswordExpires = Date.now() + 3600000;
//     await user.save();

//     const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;
//     await sendEmail({
//       to: user.email,
//       subject: "Password Reset",
//       html: `<p>Click <a href="${resetUrl}">here</a> to reset your password.</p>`,
//     });

//     res.status(200).json({ message: "Password reset email sent" });
//   } catch (error) {
//     next(error);
//   }
// };

// // =============================
// // 🔑 Reset Password
// // =============================
// export const resetPassword = async (req, res, next) => {
//   try {
//     const { token } = req.params;
//     const { password } = req.body;

//     const user = await User.findOne({
//       resetPasswordToken: token,
//       resetPasswordExpires: { $gt: Date.now() },
//     });

//     if (!user)
//       return res.status(400).json({ message: "Invalid or expired token" });

//     user.password = await hashPassword(password);
//     user.resetPasswordToken = undefined;
//     user.resetPasswordExpires = undefined;
//     await user.save();

//     res.status(200).json({ message: "Password reset successfully" });
//   } catch (error) {
//     next(error);
//   }
// };

// // import {
// //   verifyGoogleToken,
// //   verifyGithubToken,
// //   verifyFacebookToken,
// //   handleSocialLogin,
// // } from "../utils/socialLogin.js";

// // // =============================
// // // 🌐 Google Login
// // // =============================
// // export const googleLogin = async (req, res, next) => {
// //   try {
// //     const { token } = req.body; // frontend sends Google ID token
// //     const profile = await verifyGoogleToken(token);

// //     const userProfile = {
// //       id: profile.sub,
// //       email: profile.email,
// //       name: profile.name,
// //       picture: profile.picture,
// //     };

// //     await handleSocialLogin("google", userProfile, res);
// //   } catch (error) {
// //     next(error);
// //   }
// // };

// // // =============================
// // // 🌐 GitHub Login
// // // =============================
// // export const githubLogin = async (req, res, next) => {
// //   try {
// //     const { accessToken } = req.body; // frontend gets this from GitHub OAuth
// //     const profile = await verifyGithubToken(accessToken);

// //     const userProfile = {
// //       id: profile.id,
// //       email: profile.email || `${profile.login}@github.com`, // fallback
// //       name: profile.name || profile.login,
// //       picture: profile.avatar_url,
// //     };

// //     await handleSocialLogin("github", userProfile, res);
// //   } catch (error) {
// //     next(error);
// //   }
// // };

// // // =============================
// // // 🌐 Facebook Login
// // // =============================
// // export const facebookLogin = async (req, res, next) => {
// //   try {
// //     const { accessToken } = req.body;
// //     const profile = await verifyFacebookToken(accessToken);

// //     const userProfile = {
// //       id: profile.id,
// //       email: profile.email,
// //       name: profile.name,
// //       picture: profile.picture?.data?.url,
// //     };

// //     await handleSocialLogin("facebook", userProfile, res);
// //   } catch (error) {
// //     next(error);
// //   }
// // };

import User from "../models/user.model.js";
import crypto from "crypto";
import sendEmail from "../utils/sendEmail.js";
import { hashPassword, comparePassword } from "../utils/hashUtils.js";
import {
  generateAccessToken,
  generateRefreshToken,
  verifyToken,
} from "../utils/tokenUtils.js";

// Helper: set JWT cookies
const setAuthCookies = (res, accessToken, refreshToken) => {
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 15 * 60 * 1000, // 15 minutes
  });
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });
};

// =============================
// 🧠 Register (Local)
// =============================
export const register = async (req, res, next) => {
  try {
    const { fullName, email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "Email already registered" });

    const hashed = await hashPassword(password);
    const verificationToken = crypto.randomBytes(32).toString("hex");
    const verificationTokenExpires = Date.now() + 3600000; // 1 hour

    const user = await User.create({
      fullName,
      email,
      password: hashed,
      verificationToken,
      verificationTokenExpires,
      provider: "local",
    });

    const verifyUrl = `${process.env.CLIENT_URL}/verify-email/${verificationToken}`;
    await sendEmail({
      to: user.email,
      subject: "Verify Your Email",
      html: `<p>Click <a href="${verifyUrl}">here</a> to verify your email.</p>`,
    });

    res.status(201).json({
      message: "Registration successful. Please verify your email.",
    });
  } catch (error) {
    next(error);
  }
};

// =============================
// 🔑 Login (Local)
// =============================
export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email }).select("+password");
    if (!user) return res.status(400).json({ message: "Invalid credentials" });

    const isMatch = await comparePassword(password, user.password);
    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    if (!user.isVerified)
      return res.status(401).json({ message: "Please verify email first" });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    setAuthCookies(res, accessToken, refreshToken);

    user.lastLogin = new Date();
    await user.save();

    res.status(200).json({
      message: "Login successful",
      user: { id: user._id, email: user.email, role: user.role },
    });
  } catch (error) {
    next(error);
  }
};

// =============================
// 🔑 OAuth Login
// =============================
// Called after Passport.js strategy authenticates
export const oauthLogin = async (req, res) => {
  try {
    const user = req.user;
    if (!user) return res.status(400).json({ message: "OAuth login failed" });

    const accessToken = generateAccessToken(user);
    const refreshToken = generateRefreshToken(user);
    setAuthCookies(res, accessToken, refreshToken);

    res.redirect(process.env.CLIENT_URL); // redirect to frontend
  } catch (error) {
    res.status(500).json({ message: "OAuth login error", error });
  }
};

// =============================
// 🔁 Refresh Token
// =============================
export const refreshToken = async (req, res, next) => {
  const token = req.cookies.refreshToken;
  if (!token) return res.status(401).json({ message: "No refresh token" });

  try {
    const decoded = verifyToken(token, process.env.JWT_REFRESH_SECRET);
    const accessToken = generateAccessToken({ _id: decoded.id });

    res.cookie("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 15 * 60 * 1000,
    });

    res.status(200).json({ message: "Token refreshed" });
  } catch (error) {
    next(error);
  }
};

// =============================
// 🚪 Logout
// =============================
export const logout = (req, res) => {
  res.clearCookie("accessToken");
  res.clearCookie("refreshToken");
  res.status(200).json({ message: "Logged out successfully" });
};

// =============================
// 📧 Verify Email
// =============================
export const verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.params;
    const user = await User.findOne({
      verificationToken: token,
      verificationTokenExpires: { $gt: Date.now() },
    });
    if (!user)
      return res.status(400).json({ message: "Invalid or expired token" });

    user.isVerified = true;
    user.verificationToken = undefined;
    user.verificationTokenExpires = undefined;
    await user.save();

    res.status(200).json({ message: "Email verified successfully" });
  } catch (error) {
    next(error);
  }
};

// =============================
// 🔐 Forgot Password
// =============================
export const forgotPassword = async (req, res, next) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "User not found" });

    const resetToken = crypto.randomBytes(32).toString("hex");
    user.resetPasswordToken = resetToken;
    user.resetPasswordExpires = Date.now() + 3600000; // 1 hour
    await user.save();

    const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;
    await sendEmail({
      to: user.email,
      subject: "Password Reset",
      html: `<p>Click <a href="${resetUrl}">here</a> to reset your password.</p>`,
    });

    res.status(200).json({ message: "Password reset email sent" });
  } catch (error) {
    next(error);
  }
};

// =============================
// 🔑 Reset Password
// =============================
export const resetPassword = async (req, res, next) => {
  try {
    const { token } = req.params;
    const { password } = req.body;

    const user = await User.findOne({
      resetPasswordToken: token,
      resetPasswordExpires: { $gt: Date.now() },
    });
    if (!user)
      return res.status(400).json({ message: "Invalid or expired token" });

    user.password = await hashPassword(password);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;
    await user.save();

    res.status(200).json({ message: "Password reset successfully" });
  } catch (error) {
    next(error);
  }
};
