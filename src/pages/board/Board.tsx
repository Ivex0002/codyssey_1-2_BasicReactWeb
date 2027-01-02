import { useCallback, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { api } from "../../api/api";
import { ArrowLeft, FileText } from "lucide-react";
import { ProfileImg } from "../../components/common/ProfileImg";
import { AutoRequestState } from "../../components/common/RequestState";
import { storeUser } from "../../store/storeUser";
import { storeUpdateBoardForm } from "../../store/storeBoardForm";
import StateView from "../../components/common/StateView";
import { TimeoutBack } from "../../components/common/TimeoutBack";

export function Board() {
  const { id } = useParams<{ id: string }>();
  const { user: me } = storeUser();
  const boardId = Number(id);
  const [message, setMessage] = useState<string | null>(null);

  const fetchBoard = useCallback(
    () => api.functions.v1.board(boardId).GET(),
    [boardId],
  );

  const delBoard = useCallback(async () => {
    if (!window.confirm("정말 이 게시글을 삭제하시겠습니까?")) return;

    const data = await api.functions.v1.board(boardId).DELETE();
    if (data.success) {
      setMessage("게시글이 삭제되었습니다. ");
    }
  }, [boardId]);

  if (!id || !Number.isInteger(boardId) || boardId <= 0) {
    return <StateView type="error" title="유효하지 않은 보드입니다." />;
  }

  if (message)
    return <TimeoutBack type="empty" description={message} time={3} />;

  return (
    <AutoRequestState fetchFunction={fetchBoard} target="보드">
      {(board) => {
        const { title, user, content } = board;
        const isMe = board.user_id === me?.id;
        return (
          <>
            <Link
              to="/boards"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-violet-600 dark:text-gray-400 dark:hover:text-violet-400"
            >
              <ArrowLeft size={16} />
              게시판으로 돌아가기
            </Link>
            <article className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
              {/* 게시글 헤더 */}
              <header className="border-b border-gray-100 px-6 py-7 sm:px-10 dark:border-gray-800">
                <div className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-500">
                  <FileText size={15} />
                  BOARD
                  <span className="text-gray-300 dark:text-gray-600">/</span>
                  <span className="font-normal text-gray-400">#{board.id}</span>
                </div>

                <h1 className="wrap-break-word text-2xl font-bold leading-snug text-gray-900 sm:text-3xl dark:text-white">
                  {title}
                </h1>

                <Link
                  to={`/profile/${user.user_id}`}
                  className="mt-6 w-fit max-w-120 py-3 px-5 truncate rounded-2xl border border-gray-200 bg-white flex items-center gap-3 hover:-translate-y-1 transition-all duration-200  hover:border-violet-300 hover:shadow-lg hover:shadow-violet-500/5 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-violet-500/50"
                  title={`${user.nickname}의 프로필 페이지로 이동합니다`}
                >
                  <ProfileImg profile={user} size="11" />

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-800 dark:text-gray-100">
                      {user.nickname}
                    </p>
                    <p className="text-xs text-gray-400">작성자</p>
                  </div>
                </Link>
              </header>

              {/* 게시글 본문 */}
              <section className="min-h-80 px-6 py-8 sm:px-10 sm:py-10">
                <p className="whitespace-pre-wrap wrap-break-word text-sm leading-8 text-gray-700 sm:text-base dark:text-gray-300">
                  {content}
                </p>
              </section>

              {/* 게시글 하단 */}
              <footer className="flex items-center justify-between border-t border-gray-100 bg-gray-50/70 px-6 py-4 dark:border-gray-800 dark:bg-gray-950/40 sm:px-10">
                <span className="text-xs font-medium text-gray-400">
                  POST #{board.id}
                </span>
                <div className="flex items-center justify-between gap-8">
                  {isMe && (
                    <Link
                      to={`/boards/update/${board.id}`}
                      className="pri-button"
                      onClick={() => {
                        const { setBoardForm } =
                          storeUpdateBoardForm.getState();
                        setBoardForm({ title, content });
                      }}
                    >
                      수정
                    </Link>
                  )}

                  <Link to="/boards" className="pri-button">
                    목록으로
                  </Link>
                  {isMe && (
                    <button className="pri-button" onClick={delBoard}>
                      삭제
                    </button>
                  )}
                </div>
              </footer>
            </article>
          </>
        );
      }}
    </AutoRequestState>
  );
}
