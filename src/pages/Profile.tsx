import { useParams } from "react-router-dom";
import { storeUser } from "../store/storeUser";
import { useEffect, useState } from "react";
import type { Profile } from "../types/Profile";
import type { RequestStatus } from "../components/common/RequestState";

export function Profile() {
  const { id } = useParams<{ id: string }>();
  const { user: me, profile: myProfile } = storeUser();

  const [profile, setProfile] = useState<Profile | null>(null);
  const [status, setStatus] = useState<RequestStatus>("loading");

  const isMe = id === me?.id;

  useEffect(() => {
    // 이미 로그인 되어 있으면 스토어에서 데이터 빼오기
    if (isMe) return;
  }, [id, me]);
  return (
    <>
      {/* 프로필 내용 */}
      {isMe && <MyEmail />}
      {isMe && <LogoutButton />}
    </>
  );
}

function LogoutButton() {
  return null;
}

function MyEmail() {
  return null;
}
