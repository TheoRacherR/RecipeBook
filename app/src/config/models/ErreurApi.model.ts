export type ContenuErreurAPI = {
  status: number;
  code: string;
  detail: string;
  params?: Record<string, string>;
  errors?: {
    parameter?: string;
    detail: string;
  }[];
}

export type ResponseErreurApiImport = {
  status: number;
  code: string;
  errors: [];
};