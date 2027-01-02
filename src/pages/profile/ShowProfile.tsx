import { LogoutButton } from "../../components/buttons/LogoutButton";
import { MyEmail } from "../../components/common/MyEmail";
import { PageNameHeader } from "../../components/common/pageNameHeader";
import { ProfileImg } from "../../components/common/ProfileImg";
import StateView from "../../components/common/StateView";
import type { Profile } from "../../types/Profile";

interface ShowProfileProps {
  profile: Profile | null;
  email?: string;
  onRetry?: () => void;
}

export function ShowProfile({ profile, email, onRetry }: ShowProfileProps) {
  if (!profile)
    return (
      <StateView
        type="error"
        title="유효하지 않은 프로필입니다"
        onRetry={onRetry}
      />
    );

  return (
    <>
      <PageNameHeader name="Profile" />
      <section className="mx-auto w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-gray-900">
        {/* 프로필 */}
        <div className="flex flex-col items-center gap-3 border-b border-gray-100 pb-6 dark:border-gray-800">
          <ProfileImg profile={profile} size="13" />

          <div className="text-center">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">
              {profile.nickname}
            </h2>
          </div>
        </div>

        {/* 계정 정보 */}
        {email && (
          <div className="flex flex-col gap-4 pt-5">
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
                Account
              </p>
              <MyEmail email={email} />
            </div>

            <div className="flex justify-end border-t border-gray-100 pt-4 dark:border-gray-800">
              <LogoutButton />
            </div>
          </div>
        )}
      </section>
    </>
  );
}
