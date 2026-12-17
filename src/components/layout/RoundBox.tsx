import type { ReactNode } from "react";

export function RoundBox({ children }: { children: ReactNode }) {
  return <div className="bg-white rounded-2xl p-6">{children}</div>;
}
