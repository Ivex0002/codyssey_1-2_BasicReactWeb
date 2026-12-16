// import { create } from "zustand";
// import axios from "axios";
// import type { GitRepoItem } from "../type/GitRepoItem";

// interface MyGitRepo {
//   repoData: GitRepoItem[];
//   currentPageLangs: string[];
//   isLoading: boolean;
//   error: string | null;
//   totalPages: number;
//   fetchRepoData: (username: string, page: number) => Promise<void>;
// }

// export const StoreMyGitRepo = create<MyGitRepo>((set) => ({
//   repoData: [],
//   currentPageLangs: [],
//   isLoading: false,
//   error: null,
//   totalPages: 1,

//   fetchRepoData: async (username, page = 1) => {
//     set({ isLoading: true, error: null });

//     try {
//       const response = await axios.get<GitRepoItem[]>(
//         `https://api.github.com/users/${username}/repos`,
//         {
//           params: {
//             sort: "updated",
//             per_page: 15,
//             page: page,
//           },
//         },
//       );

//       const languages = [
//         ...new Set(
//           response.data
//             .map((repo) => repo.language)
//             .filter((language): language is string => language !== null),
//         ),
//       ].sort();

//       const link = response.headers["link"];
//       const lastPage = link?.match(/[?&]page=(\d+)>;\s*rel="last"/);
//       const totalPages = Number(lastPage?.[1] ?? page);

//       set({
//         repoData: response.data,
//         totalPages,
//         isLoading: false,
//         currentPageLangs: languages,
//       });
//     } catch (err) {
//       set({
//         error: `저장소 목록을 불러오는 데 실패했습니다:${err}`,
//         isLoading: false,
//       });
//     }
//   },
// }));
