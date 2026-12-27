import { useCallback } from "react";
import { BoardForm } from "./BoardForm";
import { api } from "../../api/api";
import type { CreateBoard } from "../../types/Board";
import { storeBoardForm } from "../../store/storeBoardForm";
import { useNavigate } from "react-router-dom";

export function CreateBoard() {
  const navigate = useNavigate();
  const createBoard = useCallback(async () => {
    // 요청 보낼때만 인스턴스 가져오기
    const { boardForm, setEmpty } = storeBoardForm.getState();
    await api.functions.v1.board.POST(boardForm);

    setEmpty();
    navigate(`/boards`, { replace: true });
  }, [navigate]);
  return <BoardForm reqFunction={createBoard} />;
}
