import { createAsyncThunk } from "@reduxjs/toolkit";
import type { ReduxDispatch, ReduxState } from "@config/store/store";
import type { ContenuErreurAPI } from "@config/models/ErreurApi.model";

export const createAppAsyncThunk = createAsyncThunk.withTypes<{
  state: ReduxState;
  dispatch: ReduxDispatch;
  rejectValue: ContenuErreurAPI;
}>();
