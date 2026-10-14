import { axiosParcours } from "@config/utils/axios.config";
import { Endpoints } from "@config/constants/Endpoints";
import type { ReturnMessageType } from "@config/models/shared.model";

export const supprimerUneEtape = async (
  id: string,
): Promise<ReturnMessageType> => {
  const response = await axiosParcours.delete<ReturnMessageType>(
    Endpoints.step.supprimerUneEtape(id),
  );
  return response.data;
};
