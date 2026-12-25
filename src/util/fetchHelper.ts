// import type { RequestStatus } from "../components/common/RequestState";

// export async function fetchHelper<T>(
//     setStatus: React.Dispatch<React.SetStateAction<RequestStatus>>,
//     setData: React.Dispatch<React.SetStateAction<T | null>>,
//     fetchFunction: () => Promise<T>,
// ) {
//     try {
//         setStatus("loading");

//         const data = await fetchFunction();

//         setData(data);
//         setStatus("success");
//     } catch (err) {
//         console.error(err);
//         setStatus("error");
//     }
// }
