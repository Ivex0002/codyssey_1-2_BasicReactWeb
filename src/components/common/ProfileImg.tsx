import type { Profile } from "../../types/Profile";

interface ProfileImgProps {
  profile: Profile;
  size: string;
  className?: string;
}

export function ProfileImg({ profile, size, className }: ProfileImgProps) {
  const { profile_image, nickname } = profile;
  const baseClass = `shrink-0 rounded-full size-${size} ${className ?? ""}`;
  if (!profile_image)
    return (
      <div
        className={`${baseClass} flex items-center justify-center bg-violet-100 font-semibold text-violet-600 dark:bg-violet-950 dark:text-violet-300`}
      >
        {nickname.charAt(0).toUpperCase()}
      </div>
    );
  return (
    <img
      src={profile_image}
      alt=""
      className={`${baseClass} flex items-center justify-center bg-violet-100 font-semibold text-violet-600 dark:bg-violet-950 dark:text-violet-300`}
    />
  );
}
