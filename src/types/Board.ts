import type { Profile } from "./Profile";

export interface Board {
  id: number;
  title: string;
  content: string;
  user: Profile;
}
