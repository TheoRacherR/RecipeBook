import type { RootState } from "@config/store/store";

export const selectTagMessageSuppression = (state: RootState) => state.tag.messageSuppression;

export const selectTagErreur = (state: RootState) => state.tag.erreur;