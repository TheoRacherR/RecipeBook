import { createSlice } from "@reduxjs/toolkit";
import type { ContenuErreurAPI } from "@config/models/ErreurApi.model";
import { supprimerUneEtapeThunk } from "@config/store/slice/step/stepThunks";
import type { ReturnMessageType } from "@config/models/shared.model";

export interface StepState {
  messageSuppression?: ReturnMessageType;
  erreur?: ContenuErreurAPI;
}

const initState: StepState = {
  messageSuppression: undefined,
  erreur: undefined,
};

export const stepSlice = createSlice({
  name: "step",
  initialState: initState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(supprimerUneEtapeThunk.pending, (state) => {
        state.messageSuppression = undefined;
      })
      .addCase(supprimerUneEtapeThunk.fulfilled, (state, action) => {
        state.messageSuppression = action.payload;
      })
      .addCase(supprimerUneEtapeThunk.rejected, (state, action) => {
        state.erreur = action.payload;
      })
  },
});

export const stepReducer = stepSlice.reducer;