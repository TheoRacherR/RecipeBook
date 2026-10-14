import { ReturnMessageTypeDto } from '@models/global.dto';

export const outputCreationIngredientMessage: ReturnMessageTypeDto = {
  message: 'Ingredient créé',
};

export const outputRemoveIngredient = (id: string): ReturnMessageTypeDto => {
  return {
    message: `Ingredient n°${id} supprimée`,
  };
};
