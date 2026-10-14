import type { RootState } from "@config/store/store";

export const selectRecipeMessageAjout = (state: RootState) => state.recipe.messageAjout;

export const selectRecipeListeRecettes = (state: RootState) => state.recipe.listeRecettes;
export const selectRecipeChargementListeRecettes = (state: RootState) => state.recipe.chargementListeRecettes;

export const selectRecipeListeRecettesParTexte = (state: RootState) => state.recipe.listeRecettesParTexte;
export const selectRecipeChargementListeRecettesParTexte = (state: RootState) => state.recipe.chargementListeRecettesParTexte;

export const selectRecipeMessageSuppression = (state: RootState) => state.recipe.messageSuppression;

export const selectRecipeErreur = (state: RootState) => state.recipe.erreur;
