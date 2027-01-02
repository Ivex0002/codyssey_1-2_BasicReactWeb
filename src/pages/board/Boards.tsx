import { useCallback } from "react";
import { api } from "../../api/api";
import { Link, useSearchParams } from "react-router-dom";
import { BoardCard } from "../../components/cards/BoardCard";
import { AutoRequestState } from "../../components/common/RequestState";
import { PageButton } from "../../components/buttons/PageButton";
import { PageNameHeader } from "../../components/common/pageNameHeader";

export function Boards() {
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
          <PageNameHeader name="Boards" />

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {boards?.boards.map((el) => (
              <BoardCard key={el.id} boardWithUser={el} />
            ))}
          </div>
          <div className="flex flex-row items-center w-full justify-between mt-8">
            <div />
            <PageButton
              currentPage={page}
              setPage={(page) => setSearchParams({ page: String(page) })}
              totalPages={boards.totalPages}
            />
            <Link
              to="/boards/create"
              className="inline-flex items-center justify-center rounded-xl bg-violet-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-md active:translate-y-0 dark:bg-violet-500 dark:hover:bg-violet-600"
            >
              글쓰기
            </Link>
          </div>
        </>
      )}
    </AutoRequestState>
  );
}
