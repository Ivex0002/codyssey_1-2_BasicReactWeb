import { LogoutButton } from "../../components/buttons/LogoutButton";
import { MyEmail } from "../../components/common/MyEmail";
import type { Profile } from "../../types/Profile";

interface ShowProfileProps {
  profile: Profile | null;
  email?: string;
}
export function ShowProfile({ profile, email }: ShowProfileProps) {
  return (
    <>
      {email && (
        <>
          <MyEmail email={email} />
          <LogoutButton />
        </>
      )}
    </>
  );
}
