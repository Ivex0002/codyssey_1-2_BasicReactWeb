import { keyIsLink } from "key-is-link";
import type { AxiosRequestConfig } from "axios";
import { requestFn } from "./reqfn";
import type { MyLink } from "./typelink";

export const myApi = keyIsLink<MyLink, AxiosRequestConfig>(requestFn);
