import type { RootState } from "@config/store/store";

export const selectIngredientMessageAjout = (state: RootState) => state.ingredient.messageAjout;

export const selectIngredientListeIngredientParTexte = (state: RootState) => state.ingredient.listeIngredientParTexte;
export const selectIngredientChargementListeIngredientParTexte = (state: RootState) => state.ingredient.chargementListeIngredientParTexte;

export const selectIngredientMessageSuppression = (state: RootState) => state.ingredient.messageSuppression;

export const selectIngredientErreur = (state: RootState) => state.ingredient.erreur;