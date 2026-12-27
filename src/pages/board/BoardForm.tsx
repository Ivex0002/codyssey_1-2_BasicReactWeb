import { ManualRequestState } from "../../components/common/RequestState";
import { storeUser } from "../../store/storeUser";
import type { CreateBoard } from "../../types/Board";

interface BoardFormProps<T> {
  initValue?: CreateBoard;
  reqFunction: () => Promise<T>;
}

export function BoardForm<T>({ initValue, reqFunction }: BoardFormProps<T>) {
  const { user, profile } = storeUser();

  return (
    <ManualRequestState fetchFunction={reqFunction}>
      {(_, _reqFunction) => {
        <></>;
      }}
    </ManualRequestState>
  );
}
