import { Navigate } from "react-router-dom";
import { storeUser } from "../../store/storeUser";
import { TimeoutBack } from "../../components/common/TimeoutBack";

export function MyProfile() {
  const { user } = storeUser();
  if (!user) return <TimeoutBack description="로그인 되지 않았습니다. " />;
  return <Navigate to={`/profile/${user.id}`} replace />;
}
