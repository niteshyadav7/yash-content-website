// "use client";
// import Link from "next/link";
// import { useState } from "react";

// export default function ForgotPasswordPage() {
//   const [email, setEmail] = useState("");
//   const [submitted, setSubmitted] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log(email);
//     // dispatch(sendPasswordResetEmail(email))
//     setSubmitted(true);
//   };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
//       <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
//         <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
//           Forgot Password
//         </h2>
//         <p className="text-center text-gray-500 text-sm mb-6">
//           Enter your registered email address to reset your password.
//         </p>

//         {!submitted ? (
//           <form onSubmit={handleSubmit} className="space-y-4">
//             <input
//               type="email"
//               name="email"
//               placeholder="Email Address"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//               className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
//             />

//             <button
//               type="submit"
//               className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition"
//             >
//               Send Reset Link
//             </button>
//           </form>
//         ) : (
//           <div className="text-center space-y-3">
//             <p className="text-green-600 font-medium">
//               ✅ Reset link sent to your email!
//             </p>
//             <p className="text-gray-500 text-sm">
//               Please check your inbox and follow the instructions.
//             </p>
//           </div>
//         )}

//         <p className="text-sm text-center text-gray-600 mt-6">
//           Remember your password?{" "}
//           <Link href="/auth/login" className="text-indigo-600 hover:underline font-medium">
//             Back to Login
//           </Link>
//         </p>
//       </div>
//     </div>
//   );
// }

"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { forgotPassword, resetState } from "@/redux/slices/authSlice";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");

  const dispatch = useDispatch();
  const { loading, success, error } = useSelector((state) => state.auth);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    dispatch(forgotPassword(email));
  };

  // Reset slice state when component unmounts
  useEffect(() => {
    return () => {
      dispatch(resetState());
    };
  }, [dispatch]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">
          Forgot Password
        </h2>
        <p className="text-center text-gray-500 text-sm mb-6">
          Enter your registered email address to reset your password.
        </p>

        {/* Show success, error, or form */}
        {!success ? (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-indigo-600 text-white font-semibold py-2 rounded-lg hover:bg-indigo-700 transition disabled:opacity-50"
            >
              {loading ? "Sending..." : "Send Reset Link"}
            </button>

            {error && (
              <p className="text-red-600 text-sm text-center mt-2">{error}</p>
            )}
          </form>
        ) : (
          <div className="text-center space-y-3">
            <p className="text-green-600 font-medium">
              ✅ Reset link sent to your email!
            </p>
            <p className="text-gray-500 text-sm">
              Please check your inbox and follow the instructions.
            </p>
          </div>
        )}

        <p className="text-sm text-center text-gray-600 mt-6">
          Remember your password?{" "}
          <Link
            href="/auth/login"
            className="text-indigo-600 hover:underline font-medium"
          >
            Back to Login
          </Link>
        </p>
      </div>
    </div>
  );
}
