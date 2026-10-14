import type { RootState } from "@config/store/store";

export const selectCategoryListeCategories = (state: RootState) => state.category.listeCategories;
export const selectCategoryChargementListeCategories = (state: RootState) => state.category.chargementListeCategories;

export const selectCategoryErreur = (state: RootState) => state.category.erreur;