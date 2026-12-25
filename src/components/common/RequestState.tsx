import { useCallback, useEffect, useState, type ReactNode } from "react";
import StateView from "./StateView";

type RequestStatus = "loading" | "error" | "success";

interface RequestStateProps<T> {
  fetchFunction: () => Promise<T>;
  isInitFetch?: boolean;
  children: (data: T, retry: () => Promise<void>) => ReactNode;
}

export function RequestState<T>({
  fetchFunction,
  isInitFetch = true,
  children,
}: RequestStateProps<T>) {
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<RequestStatus>("loading");

  const fetch = useCallback(async () => {
    try {
      setStatus("loading");
      const result = await fetchFunction();
      setData(result);
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  }, [fetchFunction]);

  useEffect(() => {
    if (!isInitFetch) return;
    fetch();
  }, [fetch, isInitFetch]);

  if (status === "loading") {
    return <StateView type="loading" />;
  }

  if (status === "error") {
    return <StateView type="error" />;
  }

  if (data === null) return <StateView type="empty" onRetry={fetch} />;

  return <>{children(data, fetch)}</>;
}
