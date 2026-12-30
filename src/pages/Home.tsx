import { MyMenu } from "../components/common/MyMenu";

export function Home() {
  return (
    <div className="min-h-[calc(100vh-4rem)] min-w-55 flex items-center justify-center p-6">
      <div className="w-full max-w-4xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        <MyMenu />
      </div>
    </div>
  );
}
