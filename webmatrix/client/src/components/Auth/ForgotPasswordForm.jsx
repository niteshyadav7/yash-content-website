// src/components/Auth/ForgotPasswordForm.jsx
import React, { useState } from "react";
import { toast } from "react-toastify";
import AuthWrapper from "./AuthWrapper";

const ForgotPasswordForm = () => {
  const [email, setEmail] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    // TODO: Replace with real API
    if (!email) {
      toast.error("Email is required");
    } else {
      toast.success("Reset link sent!");
    }
  };

  return (
    <AuthWrapper
      title="Forgot Password"
      subtitle="We'll send you a link to reset it"
      linkText="Back to login?"
      linkTo="/login"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="email"
          placeholder="Enter your email"
          className="w-full p-2 rounded border dark:bg-gray-700 dark:border-gray-600"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          Send Reset Link
        </button>
      </form>
    </AuthWrapper>
  );
};

export default ForgotPasswordForm;
