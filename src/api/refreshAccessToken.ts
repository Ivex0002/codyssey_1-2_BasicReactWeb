// import axios from "axios";
// import { MY_URLS } from "./MY_URLS";

// type RefreshAccessToken = {
//   detail: string;
//   data: {
//     access: string;
//   };
// };

// supabase client 측에서 토큰 관리
// /**
//  * 리프레쉬 메서드
//  * @returns {} {"access": "string"}
//  */
// export const refreshAccessToken = async (): Promise<string | null> => {
//   try {
//     const refreshClient = axios.create({
//       baseURL: MY_URLS.SUPABASE_RESTFUL_URL,
//       withCredentials: true,
//       headers: { "Content-Type": "application/json" },
//       timeout: 10000,
//     });
//     const { data } = await refreshClient.post<RefreshAccessToken>(
//       MY_URLS.REFRESH_URL,
//       {},
//     );
//     // console.log(data)
//     if (data.data.access) {
//       // console.log(data)
//       return data.data.access;
//     }

//     return null;
//   } catch {
//     return null;
//   }
// };
