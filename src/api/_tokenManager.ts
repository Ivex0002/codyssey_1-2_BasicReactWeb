// import { storeAccessToken } from "../store/_storeAccessToken";

// interface TokenStorage {
//   getAccessToken(): string | null;
//   setAccessToken(token: string): void;
//   clearTokens(): void;
// }

// class TokenManager implements TokenStorage {
//   private accessToken: string | null = null;

//   getAccessToken(): string | null {
//     return this.accessToken;
//   }

//   setAccessToken(token: string): void {
//     this.accessToken = token;
//     storeAccessToken.getState().setAccessToken(token);
//   }

//   clearTokens(): void {
//     this.accessToken = null;
//     storeAccessToken.getState().clearAccessToken();
//   }
// }
