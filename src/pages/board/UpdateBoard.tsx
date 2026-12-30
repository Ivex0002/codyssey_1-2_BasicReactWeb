import { useCallback } from "react";
import { BoardForm } from "../../components/form/BoardForm";
import { useNavigate, useParams } from "react-router-dom";
import { api } from "../../api/api";
import StateView from "../../components/common/StateView";
import type { UpdateBoard } from "../../types/Board";
import { storeUpdateBoardForm } from "../../store/storeBoardForm";

export function UpdateBoard() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const boardId = Number(id);

  // const { boardForm } = storeBoardForm(); 를 하지 않는 이유
  // storeBoardForm 의 초기값 및 함수를 필요할때만 호출하는 것이 불필요한 리랜더링을 막을 수 있음

  // 뒤로가기 등으로 컴포넌트 언마운트 될때도 초기화
  // useEffect(() => {
  //   return () => {
  //     storeUpdateBoardForm.getState().setEmpty();
  //   };
  // }, []);

  const updateBoard = useCallback(async () => {
    if (!id) return;
    // 요청 보낼때만 인스턴스 가져오기
    const { boardForm, setEmpty } = storeUpdateBoardForm.getState();
    await api.functions.v1.board(boardId).PATCH(boardForm);

    setEmpty();
    navigate(`/boards/${boardId}`, { replace: true });
  }, [boardId, navigate]);

  if (!id || !Number.isInteger(boardId) || boardId <= 0) {
    return <StateView type="error" title="유효하지 않은 보드입니다." />;
  }

  return (
    <BoardForm
      reqFunction={updateBoard}
      // initValue={storeBoardForm.getState().boardForm}
      targetStore={storeUpdateBoardForm}
    />
  );
}
