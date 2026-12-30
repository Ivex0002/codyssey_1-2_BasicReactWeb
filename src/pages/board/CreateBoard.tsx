import { useCallback } from "react";
import { BoardForm } from "./BoardForm";
import { api } from "../../api/api";
import type { CreateBoard } from "../../types/Board";
import { storeCreateBoardForm } from "../../store/storeBoardForm";
import { useNavigate } from "react-router-dom";

export function CreateBoard() {
  const navigate = useNavigate();
  const createBoard = useCallback(async () => {
    // 요청 보낼때만 인스턴스 가져오기
    const { boardForm, setEmpty } = storeCreateBoardForm.getState();
    await api.functions.v1.board.POST(boardForm);

    setEmpty();
    navigate(`/boards`, { replace: true });
  }, [navigate]);

  // 업데이트와는 다르게 뒤로가기 등으로 컴포넌트 언마운트 될때 초기화 하지 않음

  return (
    <BoardForm
      reqFunction={createBoard}
      // initValue={storeBoardForm.getState().boardForm}
      targetStore={storeCreateBoardForm}
    />
  );
}
