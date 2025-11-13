// src/redux/authService.js
import axios from "axios";

const API_URL = "http://localhost:8080/api/auth"; // change if needed

// Register
export const registerUser = async (userData) => {
  const res = await axios.post(`${API_URL}/register`, userData, {
    withCredentials: true,
  });
  return res.data;
};

// Login
export const loginUser = async (credentials) => {
  const res = await axios.post(`${API_URL}/login`, credentials, {
    withCredentials: true,
  });
  return res.data;
};

// Logout
export const logoutUser = async () => {
  const res = await axios.post(
    `${API_URL}/logout`,
    {},
    { withCredentials: true }
  );
  return res.data;
};

// Refresh token
export const refreshUser = async () => {
  const res = await axios.post(
    `${API_URL}/refresh`,
    {},
    { withCredentials: true }
  );
  return res.data;
};

// Forgot password
export const forgotPassword = async (email) => {
  const res = await axios.post(`${API_URL}/forgot-password`, { email });
  return res.data;
};

// Reset password
export const resetPassword = async (token, newPassword) => {
  const res = await axios.post(`${API_URL}/reset-password/${token}`, {
    password: newPassword,
  });
  return res.data;
};

// OAuth login (handled by backend redirect)
export const oauthLogin = async (provider) => {
  window.location.href = `${API_URL}/${provider}`;
};
