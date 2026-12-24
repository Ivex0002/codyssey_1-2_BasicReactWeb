import type { Profile } from "../../types/Profile";

interface ProfileImgProps {
  profile: Profile;
  size: string;
  className?: string;
}

export function ProfileImg({ profile, size, className }: ProfileImgProps) {
  const { profile_image, nickname } = profile;
  if (!profile_image)
    return (
      <div
        className={`flex size-${size} items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-600 dark:bg-violet-950 dark:text-violet-300 ${className}`}
      >
        {nickname.charAt(0).toUpperCase()}
      </div>
    );
  return (
    <img
      src={profile_image}
      alt=""
      className={`flex size-${size} items-center justify-center rounded-full bg-violet-100 font-semibold text-violet-600 dark:bg-violet-950 dark:text-violet-300 ${className}`}
    />
  );
}
