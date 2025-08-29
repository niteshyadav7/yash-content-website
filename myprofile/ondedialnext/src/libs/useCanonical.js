import { useRouter } from "next/router";
import { useEffect, useState } from "react";

export const useCanonical = () => {
  const router = useRouter();
  const [canonical, setCanonical] = useState("");

  const stripQueryRaw = (url) => {
    return url.split("?")[0];
  };

  useEffect(() => {
    if (typeof window !== "undefined") {
      setCanonical(stripQueryRaw(window.location.href));
    }
  }, [router.asPath]);

  if (typeof window === "undefined") {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL;
    return stripQueryRaw(`${baseUrl}${router.asPath}`);
  }

  return canonical;
};
