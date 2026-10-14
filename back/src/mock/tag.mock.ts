import { ReturnMessageTypeDto } from '@models/global.dto';

export const outputRemoveTag = (id: string): ReturnMessageTypeDto => {
  return {
    message: `Tag n°${id} supprimée`,
  };
};
