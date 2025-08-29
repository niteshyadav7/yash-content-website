import Register from "@/components/form/Register";
import Head from "next/head";
import React from "react";

const RegisterPage = () => {
  return (
    <>
      <Head>
        <title>User SignUp - One Dial</title>
        <meta
          name="description"
          content="Create your account on One Dial to list your business, connect with local services, and much more."
        />
        <link rel="canonical" href="https://onedialusa.com/user/signup" />
      </Head>
      <Register />
    </>
  );
};

export default RegisterPage;
