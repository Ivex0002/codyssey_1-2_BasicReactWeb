import { Mail } from "lucide-react";

interface MyEmailProps {
  email: string;
}

export function MyEmail({ email }: MyEmailProps) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50 px-4 py-3 dark:border-gray-800 dark:bg-gray-800/50">
      <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-600 dark:bg-violet-950 dark:text-violet-300">
        <Mail size={17} />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-xs font-medium text-gray-400">Email Address</p>
        <p className="truncate text-sm font-medium text-gray-700 dark:text-gray-200">
          {email}
        </p>
      </div>
    </div>
  );
}
