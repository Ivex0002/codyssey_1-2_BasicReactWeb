import { Link } from "react-router-dom";
import { ManualRequestState } from "../../components/common/RequestState";
import { storeUser } from "../../store/storeUser";
import type { CreateBoard } from "../../types/Board";
import { ArrowLeft, FileText } from "lucide-react";
import { ErrAndBack } from "../../components/common/ErrAndBack";
import { ProfileImg } from "../../components/common/ProfileImg";
import type { UseBoundStore, StoreApi } from "zustand";
import type { storeBoardForm } from "../../store/storeBoardForm";

interface BoardFormProps<T> {
  //   initValue: CreateBoard;
  reqFunction: () => Promise<T>;
  // update/create 구분
  targetStore: UseBoundStore<StoreApi<storeBoardForm>>;
}

export function BoardForm<T>({ reqFunction, targetStore }: BoardFormProps<T>) {
  const { user, profile } = storeUser();
  const { boardForm, setBoardForm } = targetStore();

  function setForm(key: keyof CreateBoard, value: string) {
    setBoardForm({ [key]: value });
  }

  // 로그인 안됐는데 생성/업데이트 시도할경우 에러
  if (!user || !profile)
    return <ErrAndBack description="잘못된 접근입니다. " />;

  return (
    <ManualRequestState fetchFunction={reqFunction}>
      {(_, _reqFunction) => {
        return (
          <>
            <Link
              to="/boards"
              className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-gray-500 transition-colors hover:text-violet-600 dark:text-gray-400 dark:hover:text-violet-400"
            >
              <ArrowLeft size={16} />
              게시판으로 돌아가기
            </Link>
            <article className="flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm dark:border-gray-800 dark:bg-gray-900">
              {/* 게시글 헤더 */}
              <header className="border-b border-gray-100 px-6 py-7 sm:px-10 dark:border-gray-800">
                <div className="mb-5 flex items-center gap-2 text-xs font-semibold tracking-wider text-violet-500">
                  <FileText size={15} />
                  BOARD
                  <span className="text-gray-300 dark:text-gray-600">/</span>
                </div>

                <textarea
                  className="my-text-area text-2xl font-bold leading-snug text-gray-900 sm:text-3xl dark:text-white"
                  value={boardForm.title}
                  onChange={(e) => setForm("title", e.target.value)}
                />

                <Link
                  to={`/profile/${user.id}`}
                  className="mt-6 w-fit max-w-120 py-3 px-5 truncate rounded-2xl border border-gray-200 bg-white flex items-center gap-3 hover:-translate-y-1 transition-all duration-200  hover:border-violet-300 hover:shadow-lg hover:shadow-violet-500/5 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-violet-500/50"
                  title={`${profile.nickname}의 프로필 페이지로 이동합니다`}
                >
                  <ProfileImg profile={profile} size="11" />

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-gray-800 dark:text-gray-100">
                      {profile.nickname}
                    </p>
                    <p className="text-xs text-gray-400">작성자</p>
                  </div>
                </Link>
              </header>

              {/* 게시글 본문 */}
              <section className="min-h-80 px-6 py-8 sm:px-10 sm:py-10 flex flex-1">
                <textarea
                  className="flex-1 my-text-area text-sm leading-8 text-gray-700 sm:text-base dark:text-gray-300"
                  value={boardForm.content}
                  onChange={(e) => setForm("content", e.target.value)}
                />
              </section>

              {/* 게시글 하단 */}
              <footer className="flex items-center justify-between border-t border-gray-100 bg-gray-50/70 px-6 py-4 dark:border-gray-800 dark:bg-gray-950/40 sm:px-10">
                <span className="text-xs font-medium text-gray-400">
                  내용을 작성하고 확인 버튼을 눌러주세요
                </span>
                <div className="flex items-center justify-between gap-8">
                  <button className="pri-button" onClick={_reqFunction}>
                    확인
                  </button>

                  <Link to={`/boards`} className="pri-button">
                    취소
                  </Link>
                </div>
              </footer>
            </article>
          </>
        );
      }}
    </ManualRequestState>
  );
}
