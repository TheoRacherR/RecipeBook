export type ParamsBase = {
  page: number;
  size: number;
}

export type ReturnMessageType = {
  message: string;
}

export type ReturnData = {
  params?: ParamsBase;
  data: unknown[];
}