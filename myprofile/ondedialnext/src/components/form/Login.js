"use client";
import React, { useState, useEffect } from "react";
import { useRouter } from "next/router";
import Style from "@/styles/login.module.scss";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const RECAPTCHA_SITE_KEY = "6LceBDgrAAAAAAV2ifaCyCdzCDJh1U2MpnfZ2rng";

const Login = () => {
  const router = useRouter();
  const [isClient, setIsClient] = useState(false);
  const [loginAs, setLoginAs] = useState("user"); // default: user
  const [data, setData] = useState({ email: "", password: "" });
  const [error, setError] = useState({
    emailError: "",
    passwordError: "",
    captchaError: "",
  });
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    setIsClient(true);
    if (router.pathname.includes("/vendor")) setLoginAs("vendor");
    else setLoginAs("user");
  }, [router.pathname]);

  const handleChange = (e) => {
    const { id, value } = e.target;
    setData((prev) => ({ ...prev, [id]: value }));
    setError((prev) => ({
      ...prev,
      [`${id}Error`]: value.trim() === "" ? `Please enter ${id}` : "",
    }));
  };

  const loadRecaptcha = () => {
    return new Promise((resolve, reject) => {
      if (typeof window === "undefined") return reject("Window not available");
      if (window.grecaptcha) return resolve();

      const script = document.createElement("script");
      script.src = `https://www.google.com/recaptcha/api.js?render=${RECAPTCHA_SITE_KEY}`;
      script.async = true;
      script.onload = () => window.grecaptcha.ready(() => resolve());
      script.onerror = () => reject("Failed to load reCAPTCHA script.");
      document.head.appendChild(script);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newError = {
      emailError: "",
      passwordError: "",
      captchaError: "",
    };

    if (!data.email.trim()) newError.emailError = "Please enter Email";
    if (!data.password.trim()) newError.passwordError = "Please enter Password";

    if (newError.emailError || newError.passwordError) {
      setError(newError);
      return;
    }

    setLoading(true);

    try {
      await loadRecaptcha();

      const captchaToken = await window.grecaptcha.execute(RECAPTCHA_SITE_KEY, {
        action: "login",
      });

      if (!captchaToken) {
        setError((prev) => ({
          ...prev,
          captchaError: "CAPTCHA validation failed. Please try again.",
        }));
        return;
      }

      const apiUrl =
        loginAs === "vendor"
          ? "https://backend.onedialusa.com/api/vendor-login"
          : "https://backend.onedialusa.com/api/login";

      const res = await fetch(apiUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ ...data, captcha: captchaToken }),
      });

      const json = await res.json();

      if (res.ok && json.access_token) {
        localStorage.setItem("authToken", json.access_token);
        toast.success(json.message || "Login successful!");
        setTimeout(() => {
          router.push(
            loginAs === "vendor" ? "/vendor/dashboard" : "/user/dashboard"
          );
        }, 1500);
      } else {
        const errorMsg =
          json.message ||
          (json.errors && Object.values(json.errors).flat().join(", ")) ||
          "Invalid login credentials.";
        toast.error(errorMsg);
      }
    } catch (err) {
      console.error("Login error:", err);
      toast.error("Unexpected error. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!isClient) return null;

  return (
    <div className={Style.container}>
      <ToastContainer position="top-center" autoClose={3000} />
      <div className={Style.wrapper}>
        <div className={Style.content}>
          <div className={Style.toggleTabs}>
            <button
              className={loginAs === "user" ? Style.activeTab : ""}
              onClick={() => {
                setLoginAs("user");
                router.push("/user/login");
              }}
            >
              Login as User
            </button>
            <button
              className={loginAs === "vendor" ? Style.activeTab : ""}
              onClick={() => {
                setLoginAs("vendor");
                router.push("/vendor/login");
              }}
            >
              Login as Vendor
            </button>
          </div>

          <div className={Style.text}>
            <h1>Sign In</h1>
            <p>
              Sign in to get the best deals, exclusive offers with{" "}
              <span>One Dial USA</span>
            </p>
          </div>

          <div className={Style.formbox}>
            <form onSubmit={handleSubmit}>
              <div className={Style.box}>
                <label>Email</label>
                <input
                  type="email"
                  placeholder="Enter Email"
                  value={data.email}
                  id="email"
                  onChange={handleChange}
                />
                <span>{error.emailError}</span>
              </div>

              <div className={Style.box}>
                <label>Password</label>
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter Password"
                  value={data.password}
                  id="password"
                  onChange={handleChange}
                />
                <span
                  className={Style.togglePassword}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? "🙈" : "👁️"}
                </span>
                <span>{error.passwordError}</span>
              </div>

              <div className={Style.box}>
                <span>{error.captchaError}</span>
              </div>

              <button type="submit" disabled={loading}>
                {loading ? "Verifying..." : "Login"}
              </button>
            </form>
          </div>

          <div className={Style.bottom}>
            <a href={`/${loginAs}/forget-password`}>Forget password</a>
            <h2>
              Not Registered yet? <a href={`/${loginAs}/signup`}>Join Now</a>
            </h2>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
