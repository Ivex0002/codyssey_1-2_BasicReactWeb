import { useCallback } from "react";
import { api } from "../../api/api";
import { useSearchParams } from "react-router-dom";
import { BoardCard } from "../../components/cards/BoardCard";
import { AutoRequestState } from "../../components/common/RequestState";
import { PageButton } from "../../components/buttons/PageButton";

export function Boards() {
  // todo : pagenation
  const [searchParams, setSearchParams] = useSearchParams();
  const page = Math.max(1, Number(searchParams.get("page")) || 1);

  const fetchBoards = useCallback(
    () =>
      api.functions.v1.board.GET(undefined, {
        params: { page },
      }),
    [page],
  );

  return (
    <AutoRequestState fetchFunction={fetchBoards} target="보드">
      {(boards) => (
        <>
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
          <PageButton
            currentPage={page}
            setPage={(page) => setSearchParams({ page: String(page) })}
            totalPages={boards.totalPages}
          />
        </>
      )}
    </AutoRequestState>
  );
}
