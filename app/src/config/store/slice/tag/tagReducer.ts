import { createSlice } from "@reduxjs/toolkit";
import type { ContenuErreurAPI } from "@config/models/ErreurApi.model";
import { supprimerUnTagThunk } from "@config/store/slice/tag/tagThunks";
import type { ReturnMessageType } from "@config/models/shared.model";

export interface TagState {
  messageSuppression?: ReturnMessageType;
  erreur?: ContenuErreurAPI;
}

const initState: TagState = {
  messageSuppression: undefined,
  erreur: undefined,
};

export const tagSlice = createSlice({
  name: "tag",
  initialState: initState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(supprimerUnTagThunk.pending, (state) => {
        state.messageSuppression = undefined;
      })
      .addCase(supprimerUnTagThunk.fulfilled, (state, action) => {
        state.messageSuppression = action.payload;
      })
      .addCase(supprimerUnTagThunk.rejected, (state, action) => {
        state.erreur = action.payload;
      })
  },
});

export const tagReducer = tagSlice.reducer;