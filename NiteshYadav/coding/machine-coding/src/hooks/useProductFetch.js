import { useEffect, useState } from "react";

export const useProductFetch = (url) => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const abortController = new AbortController();
    const fetchData = async () => {
      try {
        const res = await fetch(url, { signal: abortController.signal });
        if (!res.ok) throw new Error(`Error ${res.statusText}`);
        const json = await res.json();
        setData(json);
      } catch (err) {
        if (err.name !== "AbortName") {
          setError(err.message);
        }
      } finally {
        setLoading(false);
      }
    };
    fetchData();
    return () => abortController.abort();
  }, [url]);
  return { data, loading, error };
};
