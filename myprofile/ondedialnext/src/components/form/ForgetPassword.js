import React, { useState } from "react";
import Style from "@/styles/forget.module.scss";
import { useRouter } from "next/router";

const ForgetPassword = () => {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleEmailChange = (e) => {
    setEmail(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) {
      setError("Please enter your email");
      return;
    }

    setError("");
    setLoading(true);

    try {
      const response = await fetch(
        "https://backend.onedialusa.com/vendor/send-forget-mail",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        router.push(`/user/reset-password?email=${encodeURIComponent(email)}`);
      } else {
        setError(data.message || "Failed to send reset link");
      }
    } catch (err) {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={Style.pageWrapper}>
      <div className={Style.formContainer}>
        <h2 className={Style.formTitle}>Forgot Password</h2>
        <form onSubmit={handleSubmit}>
          <div className={Style.formGroup}>
            <input
              type="email"
              id="email"
              value={email}
              onChange={handleEmailChange}
              placeholder="Email Address"
              required
              className={Style.inputField}
            />
          </div>
          {error && <p className={Style.error}>{error}</p>}
          <button
            type="submit"
            className={Style.submitButton}
            disabled={loading}
          >
            {loading ? "Sending..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ForgetPassword;
