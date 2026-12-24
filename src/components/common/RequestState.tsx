import type { ReactNode } from "react";
import StateView from "./StateView";

export type RequestStatus = "loading" | "error" | "success";

interface RequestStateProps {
  status?: RequestStatus;
  empty?: boolean;
  children?: ReactNode;
}

export function RequestState({
  status,
  empty = false,
  children,
}: RequestStateProps) {
  if (status === "loading") {
    return <StateView type="loading" />;
  }

  if (status === "error") {
    return <StateView type="error" />;
  }

  if (empty) {
    return <StateView type="empty" />;
  }

  return <>{children}</>;
}
