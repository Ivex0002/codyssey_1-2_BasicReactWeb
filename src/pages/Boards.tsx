import { useEffect, useState } from "react";
import type { BoardPage } from "../types/Board";
import { api } from "../api/api";
import { useSearchParams } from "react-router-dom";
import { BoardCard } from "../components/cards/BoardCard";
import {
  RequestState,
  type RequestStatus,
} from "../components/common/RequestState";

export function Boards() {
  const [boards, setBoards] = useState<BoardPage | null>(null);
  const [status, setStatus] = useState<RequestStatus>("loading");
  // todo : pagenation
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const fetchBoards = async () => {
    try {
      setStatus("loading");

      const data = await api.functions.v1.board.GET(undefined, {
        params: { page },
      });

      setBoards(data);
      setStatus("success");
    } catch (err) {
      console.error(err);
      setStatus("error");
    }
  };

  useEffect(() => {
    fetchBoards();
  }, [page]);

  return (
    <RequestState status={status} empty={!boards || boards.boards.length === 0}>
      <div className="mb-5 flex items-center justify-between">
        <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
          Total {boards?.boards.length} posts
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {boards?.boards.map((el) => (
          <BoardCard key={el.id} boardWithUser={el} />
        ))}
      </div>
    </RequestState>
  );
}
