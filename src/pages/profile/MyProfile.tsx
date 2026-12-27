import { Navigate } from "react-router-dom";
import { storeUser } from "../../store/storeUser";
import { ErrAndBack } from "../../components/common/ErrAndBack";

export function MyProfile() {
  const { user } = storeUser();
  if (!user) return <ErrAndBack description="로그인 되지 않았습니다. " />;
  return <Navigate to={`/profile/${user.id}`} replace />;
}
