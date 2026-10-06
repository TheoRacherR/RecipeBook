import { ReturnMessageType } from '@models/Global.model';

export const outputRemoveStep = ( id: string ): ReturnMessageType => {
  return {
    message: `Etape n°${id} supprimée`,
  };
};

