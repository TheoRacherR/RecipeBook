import { axiosParcours } from "@config/utils/axios.config";
import { Endpoints } from "@config/constants/Endpoints";
import type { ReturnMessageType } from "@config/models/shared.model";

export const supprimerUnTag = async (
  id: string,
): Promise<ReturnMessageType> => {
  const response = await axiosParcours.delete<ReturnMessageType>(
    Endpoints.tag.supprimerUnTag(id),
  );
  return response.data;
};
