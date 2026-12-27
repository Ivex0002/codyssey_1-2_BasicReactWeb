import { useCallback, useEffect, useState, type ReactNode } from "react";
import StateView from "./StateView";

type RequestStatus = "idle" | "loading" | "error" | "success";

interface RequestStateProps<T> {
  fetchFunction: () => Promise<T>;
  target?: string;
  children: (data: T, retry: () => Promise<void>) => ReactNode;
}

export function AutoRequestState<T>({
  fetchFunction,
  target,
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

  if (status === "loading")
    return (
      <StateView
        type="loading"
        title={target && `${target} 데이터를 불러오는 중입니다.`}
      />
    );

  if (status === "error") return <StateView type="error" />;

  if (data === null) return <StateView type="empty" onRetry={fetch} />;

  return <>{children(data, fetch)}</>;
}

interface ManualRequestStateProps<T> {
  fetchFunction: () => Promise<T>;
  target: string;
  children: (data: T | null, trigger: () => Promise<void>) => ReactNode;
}

// todo : 로그인 성공해도 if (data === null) return <StateView type="empty" onRetry={trigger} />; 가 뜸
// 문구 정리 필요
export function ManualRequestState<T>({
  fetchFunction,
  target,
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

  if (status === "loading")
    return (
      <StateView type="loading" title={target && `${target} 요청 중입니다.`} />
    );

  if (status === "error")
    return (
      <StateView
        type="error"
        title={target && `${target} 요청에 실패했습니다`}
        onRetry={fetchFunction}
      />
    );

  if (data === null) return <StateView type="empty" onRetry={trigger} />;

  return <>{children(data, trigger)}</>;
}
