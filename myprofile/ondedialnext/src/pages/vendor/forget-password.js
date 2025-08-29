import ForgetPassword from "@/components/form/ForgetPassword";
import Head from "next/head";
import React from "react";

const ForgetPasswordPage = () => {
  return (
    <>
      <Head>
        <title>Forgot Password | One Dial</title>
        <meta
          name="description"
          content="Reset your One Dial account password easily. Access your account by securely updating your login credentials through the One Dial password recovery process."
        />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <ForgetPassword />
    </>
  );
};

export default ForgetPasswordPage;
