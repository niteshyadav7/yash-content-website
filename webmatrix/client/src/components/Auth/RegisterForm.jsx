// src/components/Auth/RegisterForm.jsx
import React, { useState } from "react";
import { toast } from "react-toastify";
import AuthWrapper from "./AuthWrapper";

const RegisterForm = () => {
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    // TODO: Replace with actual API call
    if (!formData.name || !formData.email || !formData.password) {
      toast.error("All fields are required");
    } else {
      toast.success("Registered successfully!");
    }
  };

  return (
    <AuthWrapper
      title="Join Us"
      subtitle="Create a new account"
      linkText="Already have an account?"
      linkTo="/login"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          className="w-full p-2 rounded border dark:bg-gray-700 dark:border-gray-600"
          value={formData.name}
          onChange={handleChange}
        />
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
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Register
        </button>
      </form>
    </AuthWrapper>
  );
};

export default RegisterForm;
