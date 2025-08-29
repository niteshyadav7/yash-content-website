import LoginPage from "@/login/LoginPage";
import { NextSeo } from "next-seo";

const Login = function () {
  return (
    <>
      <NextSeo
        title="Login – One Dial"
        description="Access your One Dial account to manage your listings, enquiries, and more."
        canonical="https://onedialusa.com/login"
        openGraph={{
          url: "https://onedialusa.com/login",
          title: "Login – One Dial",
          description:
            "Access your One Dial account to manage your listings, enquiries, and more.",
          site_name: "One Dial USA",
        }}
        twitter={{
          cardType: "summary_large_image",
          handle: "@onedialusa",
          site: "@onedialusa",
        }}
      />
      <LoginPage />
    </>
  );
};

export default Login;
