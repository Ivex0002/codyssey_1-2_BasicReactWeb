import { create } from "zustand";
import type { CreateBoard } from "../types/Board";

export interface storeBoardForm {
    boardForm: CreateBoard;
    setBoardForm: (value: Partial<CreateBoard>) => void;
    setEmpty: () => void;
}

const EMPTY_VALUE: CreateBoard = {
    content: "",
    title: "",
};

export const storeCreateBoardForm = create<storeBoardForm>((set) => ({
    boardForm: EMPTY_VALUE,
    setBoardForm: (value) =>
        set((state) => ({
            boardForm: {
                ...state.boardForm,
                ...value,
            },
        })),
    setEmpty: () => set({ boardForm: EMPTY_VALUE }),
}));
export const storeUpdateBoardForm = create<storeBoardForm>((set) => ({
    boardForm: EMPTY_VALUE,
    setBoardForm: (value) =>
        set((state) => ({
            boardForm: {
                ...state.boardForm,
                ...value,
            },
        })),
    setEmpty: () => set({ boardForm: EMPTY_VALUE }),
}));
