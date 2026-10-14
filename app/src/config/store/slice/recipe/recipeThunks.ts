import { QueryKeys } from "@config/constants/QueryKeys";
import type { AjoutRecipe, ListeRecipe, ReponseRecipe } from "@config/models/Recipe.model";
import type { ReturnMessageType } from "@config/models/shared.model";
import {
  ajouterRecette as ajouterRecetteService,
  recupererListeRecettes as recupererListeRecettesService,
  recupererRecettesParTexte as recupererRecettesParTexteService,
  supprimerUneRecette as supprimerUneRecetteService
} from "@config/services/recipe.service";
import { createAppAsyncThunk } from "@config/store/createAppAsyncThunk";
import { CustomError } from "@config/utils/customError";
import { queryClient } from "@config/utils/queryClient";
import type { AxiosError } from "axios";

export const ajouterUneRecetteThunk = createAppAsyncThunk<ReturnMessageType, AjoutRecipe>(
  "recipe/ajouterRecette",
  async (payload, { rejectWithValue }) => {
    try {
      return await queryClient.query({
        queryKey: [QueryKeys.ajouterRecette],
        queryFn: () => ajouterRecetteService(payload),
      });
    } catch (err) {
      return rejectWithValue(CustomError.fromError(err as AxiosError));
    }
  },
);

export const recupererListeRecettesThunk = createAppAsyncThunk<ReponseRecipe, ListeRecipe>(
  "recipe/recupererListeRecettes",
  async (params, { rejectWithValue }) => {
    try {
      return await queryClient.query({
        queryKey: [QueryKeys.recupererListeRecettes],
        queryFn: () => recupererListeRecettesService(params),
      });
    } catch (err) {
      return rejectWithValue(CustomError.fromError(err as AxiosError));
    }
  },
);

export const recupererRecettesParTexteThunk = createAppAsyncThunk<ReponseRecipe, { texte: string; params: ListeRecipe}>(
  "recipe/recupererRecettesParTexte",
  async ({ texte, params }, { rejectWithValue }) => {
    try {
      return await queryClient.query({
        queryKey: [QueryKeys.recupererRecettesParTexte],
        queryFn: () => recupererRecettesParTexteService(texte, params),
      });
    } catch (err) {
      return rejectWithValue(CustomError.fromError(err as AxiosError));
    }
  },
);

export const supprimerUneRecetteThunk = createAppAsyncThunk<ReturnMessageType, string>(
  "recipe/supprimerUneRecette",
  async (id, { rejectWithValue }) => {
    try {
      return await queryClient.query({
        queryKey: [QueryKeys.supprimerUneRecette],
        queryFn: () => supprimerUneRecetteService(id),
      });
    } catch (err) {
      return rejectWithValue(CustomError.fromError(err as AxiosError));
    }
  },
);

