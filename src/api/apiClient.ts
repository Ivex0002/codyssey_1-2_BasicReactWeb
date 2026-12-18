import { HttpClient } from "./httpClient";
import type { TokenStorage } from "./tokenManager";

export class ApiClientFactory {
  private tokenStorage: TokenStorage;

  constructor(tokenStorage: TokenStorage) {
    this.tokenStorage = tokenStorage;
  }

  // HTTP 클라이언트
  public createHttpClient(baseURL: string): HttpClient {
    return new HttpClient({
      baseURL,
      tokenStorage: this.tokenStorage,
    });
  }
}
