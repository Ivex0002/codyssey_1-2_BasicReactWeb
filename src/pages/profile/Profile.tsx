import { useParams } from "react-router-dom";
import { storeUser } from "../../store/storeUser";
import { useCallback } from "react";
import { api } from "../../api/api";
import { RequestState } from "../../components/common/RequestState";
import { ShowProfile } from "./ShowProfile";
import StateView from "../../components/common/StateView";

export function Profile() {
  const { id } = useParams<{ id: string }>();
  const { user: me, profile: myProfile } = storeUser();

  if (!id) {
    return <StateView type="error" description="잘못된 프로필 주소입니다." />;
  }

  const isMe = id === me?.id;

  const fetchProfile = useCallback(
    () => api.functions.v1.profile(id).GET(),
    [id],
  );
  return isMe ? (
    <ShowProfile profile={myProfile} email={me?.email} />
  ) : (
    <RequestState fetchFunction={fetchProfile}>
      {(profile) => <ShowProfile profile={profile} />}
    </RequestState>
  );
}
