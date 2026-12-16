import type { ComponentType } from "react";
import { Login } from "../pages/Login";
import { Item } from "../pages/Item";
import { NewItem } from "../pages/NewItem";
import { Profile } from "../pages/Profile";
import { Home } from "../pages/Home";

interface RouteConfig {
  path: string;
  component: ComponentType;
}

type Routes = Record<string, RouteConfig>;

export const routes: Routes = {
  Home: { path: "/", component: Home },
  Login: { path: "/login", component: Login },
  Item: { path: "/items/:id,", component: Item },
  NewItem: { path: "/items/new,", component: NewItem },
  Profile: { path: "/profile", component: Profile },
};
