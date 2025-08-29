"use client";
import React, { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import Style from "@/styles/register.module.scss";
import { useRouter } from "next/router";
import Link from "next/link";
import { toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Load ToastContainer only on client
const NoSSRToastContainer = dynamic(
  () => import("react-toastify").then((mod) => mod.ToastContainer),
  { ssr: false }
);

const Register = () => {
  const router = useRouter();

  // ✅ stable initial value for SSR
  const [registerAs, setRegisterAs] = useState(() => {
    if (
      typeof window !== "undefined" &&
      window.location.pathname.includes("/vendor")
    ) {
      return "vendor";
    }
    return "user";
  });

  const [data, setData] = useState({
    name: "",
    email: "",
    number: "",
    password: "",
    confirmPassword: "",
    countryCode: "",
  });

  const [error, setError] = useState({
    nameError: "",
    emailError: "",
    numberError: "",
    passwordError: "",
    confirmPasswordError: "",
    captchaError: "",
  });

  const [verifiedSuccess, setVerifiedSuccess] = useState(false);

  // ✅ Handle verification query once
  useEffect(() => {
    if (router.query.verified === "success") {
      setVerifiedSuccess(true);
      setTimeout(() => {
        const { verified, ...rest } = router.query;
        router.replace({ pathname: router.pathname, query: rest }, undefined, {
          shallow: true,
        });
      }, 5000);
    }
  }, [router.query, router.pathname, router.replace]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setData((prevData) => ({
      ...prevData,
      [id]: value,
    }));
    setError((prev) => ({
      ...prev,
      [`${id}Error`]:
        value.trim() === ""
          ? `Please enter ${id.replace(/([A-Z])/g, " $1")}`
          : "",
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newError = {
      nameError: "",
      emailError: "",
      numberError: "",
      passwordError: "",
      confirmPasswordError: "",
      captchaError: "",
    };

    let isValid = true;

    if (!data.name.trim()) {
      newError.nameError = "Please enter Name";
      isValid = false;
    }
    if (!data.email.trim()) {
      newError.emailError = "Please enter Email";
      isValid = false;
    }
    if (!data.number.trim() || data.number.length < 7) {
      newError.numberError = "Please enter a valid Mobile Number";
      isValid = false;
    }
    if (!data.password.trim()) {
      newError.passwordError = "Please enter Password";
      isValid = false;
    }
    if (!data.confirmPassword.trim()) {
      newError.confirmPasswordError = "Please confirm Password";
      isValid = false;
    } else if (data.password !== data.confirmPassword) {
      newError.confirmPasswordError = "Passwords do not match";
      isValid = false;
    }

    if (!isValid) {
      setError(newError);
      return;
    }

    const apiUrl =
      registerAs === "vendor"
        ? "https://backend.onedialusa.com/api/vendor-register"
        : "https://backend.onedialusa.com/api/register";

    try {
      const response = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: data.name,
          email: data.email,
          password: data.password,
          password_confirmation: data.confirmPassword,
          phone: data.number,
          country_code: data.countryCode,
          captcha: "123456",
        }),
      });

      const result = await response.json();

      if (response.ok) {
        if (result.token) {
          localStorage.setItem("authToken", result.token);
        }

        toast.success("Registration successful! Check your email to verify.");
        setData({
          name: "",
          email: "",
          number: "",
          password: "",
          confirmPassword: "",
          countryCode: "",
        });
        setError(newError);
        setVerifiedSuccess(true);
      } else if (response.status === 422 && result.errors) {
        const msg = Object.values(result.errors).flat().join("\n");
        toast.error("Validation Error:\n" + msg);
      } else {
        toast.error(result.message || "Server Error.");
        console.error("Server Error:", result);
      }
    } catch (err) {
      console.error("Registration error:", err);
      toast.error("Unexpected error. Please try again later.");
    }
  };

  return (
    <div className={Style.Container}>
      {/* ✅ ToastContainer only on client, no hydration issues */}
      <NoSSRToastContainer position="top-center" autoClose={3000} />

      <div className={Style.wrapper}>
        <div className={Style.content}>
          <h1>
            <span style={{ color: "rgb(225, 119, 26)" }}>Sign Up</span> to Get
            The Best <br />
            Deals, <span style={{ color: "rgb(226 27 34)" }}>
              Exclusive
            </span>{" "}
            Offers with <br /> One Dial USA
          </h1>
          <div className={Style.Image}>
            <img
              src="https://cdn.prod.website-files.com/6204f4b067d23e09bf94363b/621e5f58c565f108d10fb937_3d-useronboard-tool.png"
              alt="register"
              width={"100%"}
              height={"100%"}
            />
          </div>
        </div>

        <div className={Style.formbox}>
          <div className={Style.toggleTabs}>
            <button
              className={registerAs === "user" ? Style.activeTab : ""}
              onClick={() => {
                setRegisterAs("user");
                router.push("/user/signup");
              }}
            >
              Register as User
            </button>
            <button
              className={registerAs === "vendor" ? Style.activeTab : ""}
              onClick={() => {
                setRegisterAs("vendor");
                router.push("/vendor/signup");
              }}
            >
              Register as Vendor
            </button>
          </div>

          <div className={Style.title}>
            <h2>Sign Up</h2>
            <p>
              Create your account for free & join millions of businesses engaged
              in bulk buying and selling on America's trusted B2B platform.
            </p>
          </div>

          {verifiedSuccess && (
            <div>
              ✅ A verification link was sent to your email.
              <br />
              Please check your inbox to verify your account.
            </div>
          )}

          <div className={Style.box}>
            <form onSubmit={handleSubmit}>
              <div className={Style.InputBox}>
                <input
                  type="text"
                  placeholder="Full Name"
                  value={data.name}
                  id="name"
                  onChange={handleChange}
                />
                <span>{error.nameError}</span>
              </div>

              <div className={Style.InputBox}>
                <input
                  type="email"
                  placeholder="Email Address"
                  value={data.email}
                  id="email"
                  onChange={handleChange}
                />
                <span>{error.emailError}</span>
              </div>

              <div className={Style.InputBox}>
                <PhoneInput
                  country={"us"}
                  value={data.countryCode + data.number}
                  onChange={(value, countryData) => {
                    const dialCode = countryData?.dialCode || "";
                    const numberOnly = value.replace(dialCode, "");

                    setData((prev) => ({
                      ...prev,
                      countryCode: `+${dialCode}`,
                      number: numberOnly,
                    }));

                    setError((prev) => ({
                      ...prev,
                      numberError:
                        numberOnly.trim() === "" || numberOnly.length < 7
                          ? "Please enter a valid mobile number"
                          : "",
                    }));
                  }}
                  inputStyle={{ width: "100%" }}
                  containerClass={Style.phoneContainer}
                  inputClass={Style.phoneInput}
                  buttonClass={Style.countryButton}
                />
                <span>{error.numberError}</span>
              </div>

              <div className={Style.InputBox}>
                <input
                  type="password"
                  placeholder="Password"
                  value={data.password}
                  id="password"
                  onChange={handleChange}
                />
                <span>{error.passwordError}</span>
              </div>

              <div className={Style.InputBox}>
                <input
                  type="password"
                  placeholder="Confirm Password"
                  value={data.confirmPassword}
                  id="confirmPassword"
                  onChange={handleChange}
                />
                <span>{error.confirmPasswordError}</span>
              </div>

              {error.captchaError && (
                <div className={Style.captchaError}>{error.captchaError}</div>
              )}

              <button type="submit">Create Account</button>
            </form>
          </div>

          <div className={Style.bottom}>
            Already have an account?{" "}
            <Link
              href={registerAs === "vendor" ? "/vendor/login" : "/user/login"}
            >
              Sign In
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
