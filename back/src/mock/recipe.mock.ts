import { ReturnMessageTypeDto } from '@models/global.dto';

export const outputCreationRecipeMessage: ReturnMessageTypeDto = {
  message: 'Recipe créé',
};

export const outputRemoveRecipe = (id: string): ReturnMessageTypeDto => {
  return {
    message: `Recipe n°${id} supprimée`,
  };
};
