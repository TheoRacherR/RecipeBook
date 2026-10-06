import { ReturnMessageType } from '@models/Global.model';

export const outputCreationIngredientMessage: ReturnMessageType = {
  message: 'Ingredient créé',
};

export const outputRemoveIngredient = ( id: string ): ReturnMessageType => {
  return {
    message: `Ingredient n°${id} supprimée`,
  };
};

