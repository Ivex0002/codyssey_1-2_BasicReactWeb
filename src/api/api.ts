import { ApiClientFactory } from "./apiClient";
import { keyIsLink } from "key-is-link";
import type { AxiosRequestConfig } from "axios";
import type { ApiLinks } from "./ApiLink";
import { TokenManager } from "./tokenManager";
import { supabase } from "./supabase";
// import { MY_URLS } from "./MY_URLS";

export const tokenManager = new TokenManager(supabase);
export const apiFactory = new ApiClientFactory(tokenManager);
export const httpClient = apiFactory.createHttpClient(
  "/api",
);
const requestExecutor = httpClient.getRequestExecutor();

export const api = keyIsLink<ApiLinks, AxiosRequestConfig>(requestExecutor);
