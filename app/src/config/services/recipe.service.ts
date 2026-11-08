import { axiosParcours } from "@config/utils/axios.config";
import { Endpoints } from "@config/constants/Endpoints";
import type { ReturnMessageType } from "@config/models/shared.model";
import type { AjoutRecipe, ListeRecipe, ReponseRecipe } from "@config/models/Recipe.model";

export const ajouterRecette = async (payload: AjoutRecipe): Promise<ReturnMessageType> => {
  console.log('first')
  const response = await axiosParcours.post<ReturnMessageType>(
    Endpoints.recipe.ajouterRecette(),
    payload,
  );
  return response.data;
};

export const recupererListeRecettes = async (params: ListeRecipe): Promise<ReponseRecipe> => {
  const response = await axiosParcours.post<ReponseRecipe>(
    Endpoints.recipe.recupererListeRecettes(),
    params,
  );
  return response.data;
};

export const recupererRecettesParTexte = async (
  texte: string,
  params: ListeRecipe,
): Promise<ReponseRecipe> => {
  const response = await axiosParcours.post<ReponseRecipe>(
    Endpoints.recipe.recupererRecettesParTexte(texte),
    params,
  );
  return response.data;
};

export const supprimerUneRecette = async (
  id: string,
): Promise<ReturnMessageType> => {
  const response = await axiosParcours.delete<ReturnMessageType>(
    Endpoints.recipe.supprimerUneRecette(id),
  );
  return response.data;
};
