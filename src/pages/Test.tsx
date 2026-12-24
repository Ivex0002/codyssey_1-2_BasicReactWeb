import { useEffect, useState } from "react";
import { api } from "../api/api";
import type { BoardPage } from "../types/Board";
import { BoardCard } from "../components/cards/BoardCard";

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
      {result.boards.map((el) => (
        <BoardCard key={el.id} boardWithUser={el} />
      ))}
    </div>
  );
}
