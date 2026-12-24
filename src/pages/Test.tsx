import { useEffect, useState } from "react";
import { api } from "../api/api";
import type { BoardPage } from "../types/Board";

// todo cors 때문에 로컬호스트 요청이 막힘
// >> proxy
export function Test() {
  const [result, setResult] = useState<BoardPage | null>(null);

  useEffect(() => {
    (async () => {
      const data = await api.functions.v1.board.GET();
      setResult(data);
    })();
  }, []);

  if (!result) return;
  return (
    <div>
      <span>{result.boards[0].title ?? "게시글 없음"}</span>
      <span></span>
      <span></span>
    </div>
  );
}
