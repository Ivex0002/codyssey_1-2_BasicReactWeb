import { MyMenu } from "../components/common/MyMenu";
import { PageNameHeader } from "../components/common/pageNameHeader";

export function Home() {
  return (
    <>
      <PageNameHeader name="Home" />
      <div className="min-h-[50vh] min-w-55 flex items-center justify-center p-6">
        <div className="w-full max-w-4xl rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
          <MyMenu />
        </div>
      </div>
    </>
  );
}
