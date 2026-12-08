import { useCallback, useEffect, useRef, useState } from "react";

const useFetch = <T>(
  fetchFunction: () => Promise<T>,
  autoFetch = true,
  dependencies: readonly unknown[] = [],
) => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);
  const requestRef = useRef(0);
  const fetchFunctionRef = useRef(fetchFunction);
  const dependencyKey = JSON.stringify(dependencies);

  useEffect(() => {
    fetchFunctionRef.current = fetchFunction;
  }, [fetchFunction]);

  const fetchData = useCallback(async () => {
    const requestId = ++requestRef.current;

    try {
      setLoading(true);
      setError(null);

      const result = await fetchFunctionRef.current();

      if (requestId === requestRef.current) setData(result);
    } catch (err) {
      if (requestId === requestRef.current) {
        setError(err instanceof Error ? err : new Error("An error occurred"));
      }
    } finally {
      if (requestId === requestRef.current) setLoading(false);
    }
  }, []);

  const reset = () => {
    setData(null);
    setLoading(false);
    setError(null);
  };

  useEffect(() => {
    if (!autoFetch) return;

    const timeout = setTimeout(() => void fetchData(), 0);
    return () => {
      clearTimeout(timeout);
      requestRef.current += 1;
    };
  }, [autoFetch, dependencyKey, fetchData]);

  return { data, loading, error, refetch: fetchData, reset };
};

export default useFetch;
