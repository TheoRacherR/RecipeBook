import { ReturnMessageTypeDto } from '@models/global.dto';

export const outputRemoveStep = (id: string): ReturnMessageTypeDto => {
  return {
    message: `Etape n°${id} supprimée`,
  };
};
