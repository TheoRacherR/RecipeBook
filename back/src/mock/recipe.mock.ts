import { ReturnMessageType } from "@models/Global.model";

export const outputCreationRecipeMessage: ReturnMessageType = {
  message: 'Recipe créé',
};


export const outputRemoveRecipe = ( id: string ): ReturnMessageType => {
  return {
    message: `Recipe n°${id} supprimée`,
  };
};
