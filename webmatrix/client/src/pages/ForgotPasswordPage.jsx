// src/pages/ForgotPasswordPage.jsx
import React from "react";
import Navbar from "../components/Navbar";
import AuthWrapper from "../components/Auth/AuthWrapper";
import ForgotPasswordForm from "../components/Auth/ForgotPasswordForm";

const ForgotPasswordPage = () => (
  <>
    <Navbar />
    <AuthWrapper>
      <ForgotPasswordForm />
    </AuthWrapper>
  </>
);

export default ForgotPasswordPage;
