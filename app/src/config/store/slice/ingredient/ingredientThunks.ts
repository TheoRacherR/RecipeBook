import { QueryKeys } from "@config/constants/QueryKeys";
import type {
  IngredientCreation,
  IngredientType,
} from "@config/models/Ingredient.model";
import type { ReturnMessageType } from "@config/models/shared.model";
import { createAppAsyncThunk } from "@config/store/createAppAsyncThunk";
import { CustomError } from "@config/utils/customError";
import { queryClient } from "@config/utils/queryClient";
import type { AxiosError } from "axios";
import {
  ajouterUnIngredient as ajouterUnIngredientService,
  rechercheUnIngredientParTexte as rechercheUnIngredientParTexteService,
  supprimerUnIngredient as supprimerUnIngredientService,
} from "@config/services/ingredient.service";

export const ajouterUnIngredientThunk = createAppAsyncThunk<
  ReturnMessageType,
  IngredientCreation
>("ingredient/ajouterUnIngredient", async (payload, { rejectWithValue }) => {
  try {
    return await queryClient.query({
      queryKey: [QueryKeys.ajouterUnIngredient],
      queryFn: () => ajouterUnIngredientService(payload),
    });
  } catch (err) {
    return rejectWithValue(CustomError.fromError(err as AxiosError));
  }
});

export const rechercheUnIngredientParTexteThunk = createAppAsyncThunk<
  IngredientType[],
  string
>("ingredient/rechercheUnIngredientParTexte", async (texte, { rejectWithValue }) => {
  try {
    return await queryClient.query({
      queryKey: [QueryKeys.rechercheUnIngredientParTexte],
      queryFn: () => rechercheUnIngredientParTexteService(texte),
    });
  } catch (err) {
    return rejectWithValue(CustomError.fromError(err as AxiosError));
  }
});

export const supprimerUnIngredientThunk = createAppAsyncThunk<
  ReturnMessageType,
  string
>("ingredient/supprimerUnIngredient", async (id, { rejectWithValue }) => {
  try {
    return await queryClient.query({
      queryKey: [QueryKeys.supprimerUnIngredient],
      queryFn: () => supprimerUnIngredientService(id),
    });
  } catch (err) {
    return rejectWithValue(CustomError.fromError(err as AxiosError));
  }
});
