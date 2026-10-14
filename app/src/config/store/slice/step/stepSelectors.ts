import type { RootState } from "@config/store/store";

export const selectStepMessageSuppression = (state: RootState) => state.step.messageSuppression;

export const selectStepErreur = (state: RootState) => state.step.erreur;