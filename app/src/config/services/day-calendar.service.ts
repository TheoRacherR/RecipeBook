import { Endpoints } from "@config/constants/Endpoints";
import type { ReponseDayCalendar, DayCalendarCreation } from "@config/models/DayCalendar.model";
import type { ReturnMessageType } from "@config/models/shared.model";
import { axiosParcours } from "@config/utils/axios.config";

export const ajouterOuModifierUnJour = async (payload: DayCalendarCreation): Promise<ReturnMessageType> => {
  const response = await axiosParcours.post<ReturnMessageType>(
    Endpoints.dayCalendar.ajouterUnJourCalendrier(),
    payload,
  );
  return response.data;
};

export const recupererDesJoursEntreDates = async (startDate: string, endDate: string): Promise<ReponseDayCalendar[]> => {
  const response = await axiosParcours.get<ReponseDayCalendar[]>(
    Endpoints.dayCalendar.recupererUneListeJourCalendrier(startDate, endDate),
  );
  return response.data;
};

export const recupererDetaisJour = async (
  id: string,
): Promise<ReponseDayCalendar> => {
  const response = await axiosParcours.get<ReponseDayCalendar>(
    Endpoints.dayCalendar.recupererUnJourCalendrier(id),
  );
  return response.data;
};
