import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type Method,
} from "axios";

import type { TokenStorage } from "./tokenManager";

interface HttpClientConfig {
  baseURL: string;
  timeout?: number;
  tokenStorage: TokenStorage;
}

export type RequestExecutor = <Req, Res>(
  url: string,
  method: Method,
  data?: Req,
  config?: AxiosRequestConfig,
) => Promise<Res>;

export class HttpClient {
  private client: AxiosInstance;
  private tokenStorage: TokenStorage;

  constructor(config: HttpClientConfig) {
    this.tokenStorage = config.tokenStorage;

    this.client = axios.create({
      baseURL: config.baseURL,
      timeout: config.timeout ?? 30000,
      headers: {
        "Content-Type": "application/json",
      },
    });

    this.setupInterceptors();
  }

  private setupInterceptors(): void {
    this.client.interceptors.request.use(async (config) => {
      const token = await this.tokenStorage.getAccessToken();

      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }

      return config;
    });
  }

  public async request<Req = void, Res = unknown>(
    url: string,
    method: Method,
    data?: Req,
    config?: AxiosRequestConfig,
  ): Promise<Res> {
    const res = await this.client.request<Res>({
      url,
      method,
      data,
      ...config,
    });

    return res.data;
  }

  public getRequestExecutor(): RequestExecutor {
    return this.request.bind(this) as RequestExecutor;
  }
}
