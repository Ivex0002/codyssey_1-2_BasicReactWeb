import { ChevronLeft, ChevronRight } from "lucide-react";

interface PageButtonProps {
  totalPages: number;
  currentPage: number;
  setPage: (page: number) => void;
}

const PREV_NEXT_BTN =
  "rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-30 dark:text-gray-300 dark:hover:bg-gray-800";

export function PageButton({
  totalPages,
  currentPage,
  setPage,
}: PageButtonProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav
      aria-label="페이지 탐색"
      className="mt-8 flex items-center justify-center gap-2"
    >
      <button
        type="button"
        onClick={() => setPage(currentPage - 1)}
        disabled={currentPage === 1}
        aria-label="이전 페이지"
        className={PREV_NEXT_BTN}
      >
        <ChevronLeft size={20} />
      </button>

      {pages.map((page) => (
        <button
          key={page}
          type="button"
          onClick={() => setPage(page)}
          aria-current={currentPage === page ? "page" : undefined}
          className={`min-w-9 rounded-lg px-3 py-2 text-sm font-medium transition ${
            currentPage === page
              ? "bg-violet-600 text-white"
              : "text-gray-600 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        type="button"
        onClick={() => setPage(currentPage + 1)}
        aria-label="다음 페이지"
        disabled={currentPage === totalPages}
        className={PREV_NEXT_BTN}
      >
        <ChevronRight size={20} />
      </button>
    </nav>
  );
}
