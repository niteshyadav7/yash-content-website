import { useState, useEffect } from "react";
import axios from "axios";

export default function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!url) return;

    let isMounted = true; // Prevent state updates after unmount
    const controller = new AbortController();

    async function fetchData() {
      setLoading(true);
      setError(null);

      try {
        const res = await axios({
          url,
          signal: controller.signal,
          ...options,
        });

        if (isMounted) {
          setData(res.data);
        }
      } catch (err) {
        if (isMounted) {
          if (axios.isCancel(err)) {
            console.log("Request canceled:", err.message);
          } else {
            setError(err);
          }
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchData();

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, [url, JSON.stringify(options)]); // re-fetch if url or options change

  return { data, loading, error };
}
