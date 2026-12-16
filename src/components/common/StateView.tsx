import { LoaderCircle, AlertCircle, FolderOpen } from "lucide-react";

type StateViewProps = {
  type: "loading" | "error" | "empty";
  title?: string;
  description?: string;
  onRetry?: () => void;
};

const DEFAULT_CONTENT = {
  loading: {
    title: "데이터를 불러오는 중입니다.",
    description: "잠시만 기다려 주세요.",
  },
  error: {
    title: "데이터를 불러오지 못했습니다.",
    description: "네트워크 연결을 확인하고 다시 시도해 주세요.",
  },
  empty: {
    title: "표시할 데이터가 없습니다.",
    description: "아직 등록된 항목이 없습니다.",
  },
};

const STATE_CONFIG = {
  loading: {
    Icon: LoaderCircle,
    iconClass: "text-violet-500 animate-spin motion-reduce:animate-none",
  },
  error: {
    Icon: AlertCircle,
    iconClass: "text-red-400",
  },
  empty: {
    Icon: FolderOpen,
    iconClass: "text-gray-400",
  },
};

export default function StateView({
  type,
  title,
  description,
  onRetry,
}: StateViewProps) {
  const content = DEFAULT_CONTENT[type];
  const { Icon, iconClass } = STATE_CONFIG[type];

  return (
    <section className="flex min-h-60 w-full flex-col items-center justify-center gap-3 rounded-xl p-6 text-center">
      <Icon size={36} className={iconClass} />

      <h3 className="text-base font-semibold text-gray-800 dark:text-gray-100">
        {title ?? content.title}
      </h3>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        {description ?? content.description}
      </p>

      {type === "error" && onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="mt-2 rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-500 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
        >
          다시 시도
        </button>
      )}
    </section>
  );
}
