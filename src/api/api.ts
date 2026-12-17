import { ApiClientFactory } from "./apiClient";
import { keyIsLink } from "key-is-link";
import type { AxiosRequestConfig } from "axios";
import type { ApiLinks } from "./ApiLink";
import { MY_URLS } from "./MY_URLS";
import { TokenManager } from "./tokenManager";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  MY_URLS.SUPABASE_PROJECT_URL,
  MY_URLS.PUBLISHABLE_URL,
);
export const tokenManager = new TokenManager(supabase);
export const apiFactory = new ApiClientFactory(tokenManager);

export const httpClient = apiFactory.createHttpClient(
  MY_URLS.SUPABASE_PROJECT_URL,
);
const requestExecutor = httpClient.getRequestExecutor();

// 일반 http 통신은 트리 구조로 접근
export const api = keyIsLink<ApiLinks, AxiosRequestConfig>(requestExecutor);
