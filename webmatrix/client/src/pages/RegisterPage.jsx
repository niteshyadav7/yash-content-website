// src/pages/RegisterPage.jsx
import React from "react";
import Navbar from "../components/Navbar";
import AuthWrapper from "../components/Auth/AuthWrapper";
import RegisterForm from "../components/Auth/RegisterForm";

const RegisterPage = () => (
  <>
    <Navbar />
    <AuthWrapper>
      <RegisterForm />
    </AuthWrapper>
  </>
);

export default RegisterPage;
