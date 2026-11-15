import { Endpoints } from "@config/constants/Endpoints";
import type {
  IngredientCreation,
  IngredientType,
} from "@config/models/Ingredient.model";
import type { ReturnMessageType } from "@config/models/shared.model";
import { axiosParcours } from "@config/utils/axios.config";

export const ajouterUnIngredient = async (
  payload: IngredientCreation,
): Promise<ReturnMessageType> => {
  const response = await axiosParcours.post<ReturnMessageType>(
    Endpoints.ingredient.ajouterUnIngredient(),
    payload,
  );
  return response.data;
};

export const rechercheUnIngredientParTexte = async (
  texte: string,
): Promise<IngredientType[]> => {
  const response = await axiosParcours.get<IngredientType[]>(
    Endpoints.ingredient.recupererListeIngredientParTexte(texte),
  );
  console.log(response.data);
  return response.data;
};

export const supprimerUnIngredient = async (
  id: string,
): Promise<ReturnMessageType> => {
  const response = await axiosParcours.delete<ReturnMessageType>(
    Endpoints.ingredient.supprimerUnIngredient(id),
  );
  return response.data;
};
