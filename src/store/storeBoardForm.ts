import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { CreateBoard } from "../types/Board";

export interface StoreBoardForm {
    boardForm: CreateBoard;
    setBoardForm: (value: Partial<CreateBoard>) => void;
    setEmpty: () => void;
}

export const EMPTY_BOARD: CreateBoard = {
    content: "",
    title: "",
};

function makeStoreBoardForm(name: string) {
    return create<StoreBoardForm>()(
        persist(
            (set) => ({
                boardForm: EMPTY_BOARD,
                setBoardForm: (value) =>
                    set((state) => ({
                        boardForm: {
                            ...state.boardForm,
                            ...value,
                        },
                    })),
                setEmpty: () => set({ boardForm: EMPTY_BOARD }),
            }),
            {
                name,
                partialize: (state) => ({ boardForm: state.boardForm }),
            },
        ),
    );
}

export const storeCreateBoardForm = makeStoreBoardForm("storeCreateBoardForm");

export const storeUpdateBoardForm = makeStoreBoardForm("storeUpdateBoardForm");
