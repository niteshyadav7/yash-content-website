// src/components/Auth/LoginForm.jsx
import React, { useState } from "react";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import AuthWrapper from "./AuthWrapper";

const LoginForm = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // TODO: Replace with actual API call
    if (!formData.email || !formData.password) {
      toast.error("All fields are required");
    } else {
      toast.success("Logged in successfully!");
    }
  };

  return (
    <AuthWrapper
      title="Welcome Back"
      subtitle="Login to your account"
      linkText="Don't have an account?"
      linkTo="/register"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          name="email"
          placeholder="Email"
          className="w-full p-2 rounded border dark:bg-gray-700 dark:border-gray-600"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="password"
          name="password"
          placeholder="Password"
          className="w-full p-2 rounded border dark:bg-gray-700 dark:border-gray-600"
          value={formData.password}
          onChange={handleChange}
        />
        <div className="flex justify-end text-sm">
          <Link to="/forgot-password" className="text-blue-500 hover:underline">
            Forgot password?
          </Link>
        </div>
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Login
        </button>
      </form>
    </AuthWrapper>
  );
};

export default LoginForm;
