"use client";

import { useRouter } from "next/router";
import { useEffect, useState } from "react";

const PrivateRoute = ({ children }) => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      router.replace("/login"); // redirect on client side
    } else {
      setIsAuth(true);
    }

    setLoading(false);
  }, [router]);

  if (loading) {
    // SSR and CSR will always render this first → no hydration mismatch
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <p>Loading...</p>
      </div>
    );
  }

  return isAuth ? children : null;
};

export default PrivateRoute;
