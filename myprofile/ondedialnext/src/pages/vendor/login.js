import Login from "@/components/form/Login";
import Head from "next/head";
import React from "react";

const LoginPage = () => {
  return (
    <>
      <Head>
        <title>Vendor Login - One Dial</title>
        <meta
          name="description"
          content="Access your One Dial account to manage your business listings and services."
        />
        <link rel="canonical" href="https://onedialusa.com/user/login" />
      </Head>
      <Login />
    </>
  );
};

export default LoginPage;
