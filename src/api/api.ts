import { ApiClientFactory } from "./apiClient";
import { TokenManager } from "./tokenManager";
import { keyIsLink } from "key-is-link";
import type { AxiosRequestConfig } from "axios";
import { ApiLinks } from "./ApiLink";
import { MY_URLS } from "./MY_URLS";

export const tokenManager = new TokenManager();
export const apiFactory = new ApiClientFactory(tokenManager);

export const httpClient = apiFactory.createHttpClient(MY_URLS.BASE_URL);
const requestExecutor = httpClient.getRequestExecutor();

// 일반 http 통신은 트리 구조로 접근
export const api = keyIsLink<ApiLinks, AxiosRequestConfig>(requestExecutor);
