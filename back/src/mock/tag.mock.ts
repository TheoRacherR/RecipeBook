import { ReturnMessageType } from '@models/Global.model';

export const outputRemoveTag = ( id: string ): ReturnMessageType => {
  return {
    message: `Tag n°${id} supprimée`,
  };
};

