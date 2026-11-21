import { Endpoints } from "@config/constants/Endpoints";
import type { ReponseDayCalendar, DayCalendarCreation } from "@config/models/DayCalendar.model";
import type { ReturnMessageType } from "@config/models/shared.model";
import { axiosParcours } from "@config/utils/axios.config";

export const ajouterOuModifierUnJour = async (payload: DayCalendarCreation): Promise<ReturnMessageType> => {
  if (!payload.recipeEveningId && !payload.recipeLunchId) {
    throw new Error('Aucune recette renseingé')
  }
  const response = await axiosParcours.post<ReturnMessageType>(
    Endpoints.dayCalendar.ajouterUnJourCalendrier(),
    payload,
  );
  return response.data;
};

export const recupererDesJoursEntreDates = async (startDate: number, endDate: number): Promise<ReponseDayCalendar[]> => {
  const response = await axiosParcours.get<ReponseDayCalendar[]>(
    Endpoints.dayCalendar.recupererUneListeJourCalendrier(startDate, endDate),
  );
  return response.data;
};

export const recupererDetaisJour = async (
  date: number,
): Promise<ReponseDayCalendar> => {
  const response = await axiosParcours.get<ReponseDayCalendar>(
    Endpoints.dayCalendar.recupererUnJourCalendrier(date),
  );
  return response.data;
};
