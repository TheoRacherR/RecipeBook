import { ReturnMessageTypeDto } from '@models/global.dto';

export const outputCreationIngredientRecipeMessage: ReturnMessageTypeDto = {
  message: 'IngredientRecipe créé',
};

export const outputRemoveIngredientRecipe = (id: string): ReturnMessageTypeDto => {
  return {
    message: `IngredientRecipe n°${id} supprimée`,
  };
};
