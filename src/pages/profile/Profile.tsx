import { useParams } from "react-router-dom";
import { storeUser } from "../../store/storeUser";
import { useCallback } from "react";
import { api } from "../../api/api";
import { AutoRequestState } from "../../components/common/RequestState";
import { ShowProfile } from "./ShowProfile";
import { TimeoutBack } from "../../components/common/TimeoutBack";
import StateView from "../../components/common/StateView";

export function Profile() {
  const { id } = useParams<{ id: string }>();
  const { user: me, profile: myProfile, isInitialized } = storeUser();

  if (!id) {
    return <TimeoutBack description="잘못된 프로필 주소입니다." />;
  }

  const isMe = id === me?.id;

  const fetchProfile = useCallback(
    () => api.functions.v1.profile(id).GET(),
    [id],
  );

  if (!isInitialized) return <StateView type="loading" />;

  return isMe ? (
    <ShowProfile profile={myProfile} email={me?.email} onRetry={fetchProfile} />
  ) : (
    <AutoRequestState fetchFunction={fetchProfile} target="프로필">
      {(profile) => <ShowProfile profile={profile} />}
    </AutoRequestState>
  );
}
