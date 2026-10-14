import axios, { AxiosError, type AxiosInstance } from "axios";
import { Cookies } from "react-cookie";
import { Routes } from "@config/constants/Routes";
import type { ResponseErreurApiImport } from "@config/models/ErreurApi.model";

export const createAxiosInstance = (baseURL: string): AxiosInstance => {
  const instance = axios.create({
    baseURL,
    timeout: 20000,
    withCredentials: true,
  });

  instance.interceptors.request.use((config) => {
    const cookies = new Cookies();
    const jetonCSRF = cookies.get("XSFR-TOKEN");
    if (jetonCSRF) {
      config.headers["X-XSFR-TOKEN"] = jetonCSRF;
    }
    return config;
  });

  instance.interceptors.response.use(
    (response) => response,
    (error: AxiosError<ResponseErreurApiImport>) => {
      if (error?.response?.data?.code === "DOUBLE_AUTH_REQUIRED") {
        if (
          globalThis.location.pathname !== Routes.public.doubleAuthentification
        ) {
          globalThis.location.href = Routes.public.doubleAuthentification;
        }
      }
      return Promise.reject(error as Error);
    },
  );

  return instance;
};

const axiosParcours = createAxiosInstance(
  import.meta.env.REACT_APP_URL_NEST || "http://localhost:3333",
);

export { axiosParcours };
