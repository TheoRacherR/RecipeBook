import type { ReponseRecipe } from "@config/models/Recipe.model";
import { createSlice } from "@reduxjs/toolkit";
import { ajouterUneRecetteThunk, recupererListeRecettesThunk, recupererRecettesParTexteThunk, supprimerUneRecetteThunk } from "@config/store/slice/recipe/recipeThunks";
import type { ReturnMessageType } from "@config/models/shared.model";
import type { ContenuErreurAPI } from "@config/models/ErreurApi.model";

export interface RecipeState {
  messageAjout?: ReturnMessageType;
  listeRecettes?: ReponseRecipe;
  chargementListeRecettes: boolean;
  listeRecettesParTexte?: ReponseRecipe;
  chargementListeRecettesParTexte: boolean;
  messageSuppression?: ReturnMessageType;
  erreur?: ContenuErreurAPI;
}

const initState: RecipeState = {
  messageAjout: undefined,
  listeRecettes: undefined,
  chargementListeRecettes: false,
  listeRecettesParTexte: undefined,
  chargementListeRecettesParTexte: false,
  messageSuppression: undefined,
  erreur: undefined,
};

export const recipeSlice = createSlice({
  name: "recette",
  initialState: initState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(ajouterUneRecetteThunk.pending, (state) => {
        state.messageAjout = undefined;
      })
      .addCase(ajouterUneRecetteThunk.fulfilled, (state, action) => {
        state.messageAjout = action.payload;
      })
      .addCase(ajouterUneRecetteThunk.rejected, (state, action) => {
        state.erreur = action.payload;
      })

      .addCase(recupererListeRecettesThunk.pending, (state) => {
        state.listeRecettes = undefined;
        state.chargementListeRecettesParTexte = true;
      })
      .addCase(recupererListeRecettesThunk.fulfilled, (state, action) => {
        state.listeRecettes = action.payload;
        state.chargementListeRecettesParTexte = false;
      })
      .addCase(recupererListeRecettesThunk.rejected, (state, action) => {
        state.erreur = action.payload;
        state.chargementListeRecettesParTexte = false;
      })

      .addCase(recupererRecettesParTexteThunk.pending, (state) => {
        state.listeRecettesParTexte = undefined;
        state.chargementListeRecettes = true;
      })
      .addCase(recupererRecettesParTexteThunk.fulfilled, (state, action) => {
        state.listeRecettesParTexte = action.payload;
        state.chargementListeRecettes = false;
      })
      .addCase(recupererRecettesParTexteThunk.rejected, (state, action) => {
        state.erreur = action.payload;
        state.chargementListeRecettes = false;
      })

      .addCase(supprimerUneRecetteThunk.pending, (state) => {
        state.messageSuppression = undefined;
      })
      .addCase(supprimerUneRecetteThunk.fulfilled, (state, action) => {
        state.messageSuppression = action.payload;
      })
      .addCase(supprimerUneRecetteThunk.rejected, (state, action) => {
        state.erreur = action.payload;
      })
  },
});

export const recipeReducer = recipeSlice.reducer;