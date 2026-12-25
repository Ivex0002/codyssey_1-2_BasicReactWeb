import { Link } from "react-router-dom";
import type { BoardWithUser } from "../../types/Board";
import { ProfileImg } from "../common/ProfileImg";

export function BoardCard({ boardWithUser }: { boardWithUser: BoardWithUser }) {
  const { title, content, user, id } = boardWithUser;

  return (
    <article className="group flex flex-col gap-4 rounded-2xl border border-gray-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg hover:shadow-violet-500/5 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-violet-500/50">
      {/* 작성자 */}
      <div className="flex items-center gap-3">
        <ProfileImg profile={user} size="10" />
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-gray-800 dark:text-gray-100">
            {user.nickname}
          </p>
          <p className="text-xs text-gray-400">작성자</p>
        </div>
      </div>

      {/* 게시글 */}
      <div className="flex flex-1 flex-col gap-2">
        <h3 className="line-clamp-1 text-lg font-bold text-gray-900 transition-colors group-hover:text-violet-600 dark:text-white dark:group-hover:text-violet-400">
          {title}
        </h3>

        <p className="line-clamp-3 min-h-18 whitespace-pre-wrap wrap-break-words text-sm leading-6 text-gray-500 dark:text-gray-400">
          {content}
        </p>
      </div>

      {/* 하단 */}
      <div className="flex items-center justify-between border-t border-gray-100 pt-3 dark:border-gray-800">
        <span className="text-xs font-medium text-gray-400">BOARD</span>

        <Link
          to={`/boards/${id}`}
          className="text-xs font-semibold text-violet-500 transition-transform group-hover:translate-x-1 cursor-pointer"
        >
          Read more →
        </Link>
      </div>
    </article>
  );
}
