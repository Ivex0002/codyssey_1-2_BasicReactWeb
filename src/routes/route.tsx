import type { ComponentType } from "react";
import { LogIn } from "../pages/auth/Login";
import { Board } from "../pages/board/Board";
import { CreateBoard } from "../pages/board/CreateBoard";
import { UpdateBoard } from "../pages/board/UpdateBoard";
import { Profile } from "../pages/profile/Profile";
import { Home } from "../pages/Home";
import { SignUp } from "../pages/auth/SignUp";
import { Boards } from "../pages/board/Boards";
import { Test } from "../pages/Test";
import { MyProfile } from "../pages/profile/MyProfile";

interface RouteConfig {
  path: string;
  component: ComponentType;
}

type Routes = Record<string, RouteConfig>;

export const routes: Routes = {
  Test: { path: "/test", component: Test },
  Home: { path: "/", component: Home },

  LogIn: { path: "/login", component: LogIn },
  SignUp: { path: "/signup", component: SignUp },
  // 프로필 페이지에서 로그아웃 가능
  Profile: { path: "/profile/:id", component: Profile },
  MyProfile: { path: "/profile/me", component: MyProfile },

  Boards: { path: "/boards", component: Boards },
  CreateBoard: { path: "/boards/create", component: CreateBoard },
  // 보드 1개 단일 확인에서 삭제/수정 기능
  Board: { path: "/boards/:id", component: Board },
  UpdateBoard: { path: "/boards/update/:id", component: UpdateBoard },
} as const;

export function getNavMenu(isLoggedIn: boolean) {
  const userMenu = isLoggedIn
    ? {
        CreateBoard: routes.CreateBoard,
        MyProfile: routes.MyProfile,
      }
    : {
        LogIn: routes.LogIn,
      };

  return {
    Home: routes.Home,
    Boards: routes.Boards,
    // Test: routes.Test,
    ...userMenu,
  };
}
