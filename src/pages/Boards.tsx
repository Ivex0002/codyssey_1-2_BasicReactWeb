import { useEffect, useState } from "react";
import type { BoardPage } from "../types/Board";
import { api } from "../api/api";
import { useSearchParams } from "react-router-dom";
import { BoardCard } from "../components/cards/BoardCard";
import StateView from "../components/common/StateView";

export function Boards() {
  const [boards, setBoards] = useState<BoardPage | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);

  // todo : pagenation
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const fetchBoards = async () => {
    try {
      setLoading(true);
      setError(false);

      const data = await api.functions.v1.board.GET(undefined, {
        params: { page },
      });

      setBoards(data);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBoards();
  }, [page]);

  if (loading) {
    return <StateView type="loading" />;
  }

  if (error) {
    return <StateView type="error" />;
  }

  if (!boards || boards.boards.length === 0) {
    return <StateView type="empty" />;
  }

  return (
    <>
      <div className="mb-5 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          Total {boards.boards.length} posts
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {boards.boards.map((el) => (
          <BoardCard key={el.id} boardWithUser={el} />
        ))}
      </div>
    </>
  );
}
