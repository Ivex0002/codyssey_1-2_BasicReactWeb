import { useCallback, useEffect, useState, type ReactNode } from "react";
import StateView from "./StateView";

export type RequestStatus = "loading" | "error" | "success";

interface RequestStateProps<T> {
  fetchFunction: () => Promise<T>;
  // status?: RequestStatus;
  // empty?: boolean;
  // children?: ReactNode;
  children: (data: T) => ReactNode;
}

export function RequestState<T>({
  fetchFunction,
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
    fetch();
  }, [fetch]);

  if (status === "loading") {
    return <StateView type="loading" />;
  }

  if (status === "error") {
    return <StateView type="error" />;
  }

  if (data === null) return <StateView type="empty" onRetry={fetch} />;

  return <>{children(data)}</>;
}
