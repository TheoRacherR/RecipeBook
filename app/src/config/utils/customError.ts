import type { ContenuErreurAPI } from "@config/models/ErreurApi.model";
import type { AxiosError } from "axios";

export class CustomError extends Error {
  public code: string;
  public status?: number;
  public apiErrorContent: ContenuErreurAPI;

  constructor(error: Error | AxiosError) {
    super(error.message);

    if ((error as AxiosError<ContenuErreurAPI>).isAxiosError) {
      const axiosError = error as AxiosError<ContenuErreurAPI>;
      this.status = axiosError.response?.status ?? 0;
      this.code = axiosError.code ?? "00.00.00";
      this.apiErrorContent = {
        status: axiosError.response?.status ?? 0,
        code: axiosError.response?.data.code ?? axiosError.code ?? "00.00.00",
        detail: error.message,
        errors: axiosError.response?.data.errors ?? [
          {
            parameter: error.name,
            detail: error.message,
          },
        ],
        params: axiosError.response?.data.params,
      };
    } else {
      this.code = "00.00.00";
      this.status = 0;
      this.apiErrorContent = {
        status: 0,
        code: "00.00.00",
        detail: error.message,
        errors: [
          {
            parameter: error.name,
            detail: error.message,
          },
        ],
      };
    }

    Object.setPrototypeOf(this, CustomError.prototype);
  }

  static fromError(error: Error | AxiosError): ContenuErreurAPI {
    const errorInstance = new CustomError(error);
    let detail = errorInstance.message;
    let code = errorInstance.code;
    const axiosError = error as AxiosError;
    if (
      (axiosError?.config?.headers as Record<string, unknown> | undefined)?.[
        "x-skip-generic-error"
      ] === "true"
    ) {
      return {
        status: axiosError.response?.status ?? 0,
        code: code,
        detail: "",
        params: errorInstance.apiErrorContent.params,
        errors: errorInstance.apiErrorContent.errors,
      };
    }

    if (
      axiosError?.response?.data &&
      typeof axiosError.response.data === "object"
    ) {
      if (
        "detail" in axiosError.response.data &&
        typeof axiosError.response.data.detail === "string"
      ) {
        detail = axiosError.response.data.detail;
      }
      if (
        "code" in axiosError.response.data &&
        typeof axiosError.response.data.code === "string"
      ) {
        code = axiosError.response.data.code;
      }
    }
    return {
      status: errorInstance.status ?? 0,
      code: code,
      detail: detail,
      params: errorInstance.apiErrorContent.params,
      errors: errorInstance.apiErrorContent.errors,
    };
  }
}
