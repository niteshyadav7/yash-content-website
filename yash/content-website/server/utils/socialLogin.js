import jwt from "jsonwebtoken";
import axios from "axios";
import User from "../models/user.model.js";
import { generateAccessToken, generateRefreshToken } from "./tokenUtils.js";

// 🌐 Verify Google Token
export const verifyGoogleToken = async (token) => {
  const response = await axios.get(
    `https://www.googleapis.com/oauth2/v3/tokeninfo?id_token=${token}`
  );
  return response.data; // contains email, name, picture, sub, etc.
};

// 🌐 Verify GitHub Token
export const verifyGithubToken = async (accessToken) => {
  const response = await axios.get("https://api.github.com/user", {
    headers: { Authorization: `token ${accessToken}` },
  });
  return response.data; // login, id, avatar_url, email (might be null)
};

// 🌐 Verify Facebook Token
export const verifyFacebookToken = async (accessToken) => {
  const response = await axios.get(
    `https://graph.facebook.com/me?fields=id,name,email,picture&access_token=${accessToken}`
  );
  return response.data;
};

// 🧠 Handle social login (common logic)
export const handleSocialLogin = async (provider, profile, res) => {
  let user = await User.findOne({ email: profile.email });

  if (!user) {
    user = await User.create({
      fullName: profile.name,
      email: profile.email,
      provider,
      providerId: profile.id,
      isVerified: true,
      avatar: profile.picture,
    });
  }

  const accessToken = generateAccessToken(user);
  const refreshToken = generateRefreshToken(user);

  // set cookies like before
  res.cookie("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 15 * 60 * 1000,
  });
  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    message: `${provider} login successful`,
    user: { id: user._id, email: user.email, role: user.role },
  });
};
