import { Alert } from "react-native";
import { useEffect, useState, useCallback, useRef } from "react";

interface UseAsyncDataOptions<T, P = undefined> {
  fn: (params?: P) => Promise<T>;
  params?: P;
  skip?: boolean;
}

interface UseAsyncDataReturn<T, P> {
  data: T | null;
  loading: boolean;
  error: string | null;
  refetch: (newParams?: P) => Promise<void>;
}

export const useAsyncData = <T, P = undefined>({
  fn,
  params,
  skip = false,
}: UseAsyncDataOptions<T, P>): UseAsyncDataReturn<T, P> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(!skip);
  const [error, setError] = useState<string | null>(null);
  const paramsKey = JSON.stringify(params ?? null);
  const fnRef = useRef(fn);

  useEffect(() => {
    fnRef.current = fn;
  }, [fn]);

  const fetchData = useCallback(
    async (fetchParams?: P) => {
      setLoading(true);
      setError(null);

      try {
        const result = await fnRef.current(fetchParams);
        setData(result);
      } catch (err: unknown) {
        const errorMessage =
          err instanceof Error ? err.message : "An unknown error occurred";
        setError(errorMessage);
        Alert.alert("Error", errorMessage);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    if (!skip) {
      fetchData(params);
    }
  }, [fetchData, paramsKey, skip]);

  const refetch = async (newParams?: P) => await fetchData(newParams ?? params);

  return { data, loading, error, refetch };
};
