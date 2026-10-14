import { createSlice } from "@reduxjs/toolkit";
import type { ContenuErreurAPI } from "@config/models/ErreurApi.model";
import { recupererListeCategoriesThunk } from "@config/store/slice/catgeory/catgeoryThunks";
import type { CategoryType } from '@config/models/Category.model';

export interface CatregoryState {
  listeCategories?: CategoryType[];
  chargementListeCategories: boolean;
  erreur?: ContenuErreurAPI;
}

const initState: CatregoryState = {
  listeCategories: undefined,
  chargementListeCategories: false,
  erreur: undefined,
};

export const categorySlice = createSlice({
  name: "categorie",
  initialState: initState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(recupererListeCategoriesThunk.pending, (state) => {
        state.chargementListeCategories = true;
        state.listeCategories = undefined;
      })
      .addCase(recupererListeCategoriesThunk.fulfilled, (state, action) => {
        state.chargementListeCategories = false;
        state.listeCategories = action.payload;
      })
      .addCase(recupererListeCategoriesThunk.rejected, (state, action) => {
        state.chargementListeCategories = false;
        state.erreur = action.payload;
      })
  },
});

export const categoryReducer = categorySlice.reducer;