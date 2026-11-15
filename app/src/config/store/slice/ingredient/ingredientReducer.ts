import { createSlice } from "@reduxjs/toolkit";
import {
  ajouterUnIngredientThunk,
  rechercheUnIngredientParTexteThunk,
  supprimerUnIngredientThunk,
} from "@config/store/slice/ingredient/ingredientThunks";
import type { ReturnMessageType } from "@config/models/shared.model";
import type { ContenuErreurAPI } from "@config/models/ErreurApi.model";
import type { IngredientType } from "@config/models/Ingredient.model";

export interface IngredientState {
  messageAjout?: ReturnMessageType;
  listeIngredientParTexte?: IngredientType[];
  chargementListeIngredientParTexte: boolean;
  messageSuppression?: ReturnMessageType;
  erreur?: ContenuErreurAPI;
}

const initState: IngredientState = {
  messageAjout: undefined,
  listeIngredientParTexte: undefined,
  chargementListeIngredientParTexte: false,
  messageSuppression: undefined,
  erreur: undefined,
};

export const ingredientSlice = createSlice({
  name: "ingredient",
  initialState: initState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(ajouterUnIngredientThunk.pending, (state) => {
        state.messageAjout = undefined;
      })
      .addCase(ajouterUnIngredientThunk.fulfilled, (state, action) => {
        state.messageAjout = action.payload;
      })
      .addCase(ajouterUnIngredientThunk.rejected, (state, action) => {
        state.erreur = action.payload;
      })

      .addCase(rechercheUnIngredientParTexteThunk.pending, (state) => {
        state.listeIngredientParTexte = undefined;
        state.chargementListeIngredientParTexte = true;
      })
      .addCase(
        rechercheUnIngredientParTexteThunk.fulfilled,
        (state, action) => {
          state.listeIngredientParTexte = action.payload;
          state.chargementListeIngredientParTexte = false;
        },
      )
      .addCase(rechercheUnIngredientParTexteThunk.rejected, (state, action) => {
        state.erreur = action.payload;
        state.chargementListeIngredientParTexte = false;
      })

      .addCase(supprimerUnIngredientThunk.pending, (state) => {
        state.messageSuppression = undefined;
      })
      .addCase(supprimerUnIngredientThunk.fulfilled, (state, action) => {
        state.messageSuppression = action.payload;
      })
      .addCase(supprimerUnIngredientThunk.rejected, (state, action) => {
        state.erreur = action.payload;
      });
  },
});

export const ingredientReducer = ingredientSlice.reducer;
