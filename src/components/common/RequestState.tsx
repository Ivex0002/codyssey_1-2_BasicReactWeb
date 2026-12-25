import { useCallback, useEffect, useState, type ReactNode } from "react";
import StateView from "./StateView";

type RequestStatus = "idle" | "loading" | "error" | "success";

interface RequestStateProps<T> {
  fetchFunction: () => Promise<T>;
  children: (data: T, retry: () => Promise<void>) => ReactNode;
}

export function AutoRequestState<T>({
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

  if (status === "loading") return <StateView type="loading" />;

  if (status === "error") return <StateView type="error" />;

  if (data === null) return <StateView type="empty" onRetry={fetch} />;

  return <>{children(data, fetch)}</>;
}

interface ManualRequestStateProps<T> {
  fetchFunction: () => Promise<T>;
  children: (data: T | null, trigger: () => Promise<void>) => ReactNode;
}

// todo : 로그인 성공해도 if (data === null) return <StateView type="empty" onRetry={trigger} />; 가 뜸
// 문구 정리 필요
export function ManualRequestState<T>({
  fetchFunction,
  children,
}: ManualRequestStateProps<T>) {
  const [data, setData] = useState<T | null>(null);
  const [status, setStatus] = useState<RequestStatus>("idle");

  const trigger = useCallback(async () => {
    try {
      setStatus("loading");
      const result = await fetchFunction();
      setData(result);
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }, [fetchFunction]);

  if (status === "idle") return <>{children(data, trigger)}</>;

  if (status === "error") return <StateView type="error" />;

  if (data === null) return <StateView type="empty" onRetry={trigger} />;

  return <>{children(data, trigger)}</>;
}
