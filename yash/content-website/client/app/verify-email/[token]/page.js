"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "next/navigation";
import Link from "next/link";

export default function VerifyEmailPage() {
  const { token } = useParams();
  const [status, setStatus] = useState("Verifying your email...");

  useEffect(() => {
    const verifyEmail = async () => {
      try {
        const res = await axios.get(`http://localhost:8080/api/auth/verify-email/${token}`);
        setStatus(res.data.message || "Email verified successfully!");
      } catch (error) {
        setStatus(
          error.response?.data?.message ||
            "Verification failed. The link may be invalid or expired."
        );
      }
    };
    verifyEmail();
  }, [token]);

  return (
    <div className="min-h-screen flex flex-col justify-center items-center text-center p-6">
      <h1 className="text-3xl font-bold mb-4">Email Verification</h1>
      <p className="text-lg">{status}</p>

      {status.toLowerCase().includes("success") && (
        <Link
          href="/auth/login"
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Go to Login
        </Link>
      )}
    </div>
  );
}
