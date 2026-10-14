import type { RootState } from "@config/store/store";

export const selectDayCalendarMessageAjout = (state: RootState) => state.dayCalendar.messageAjout;

export const selectDayCalendarListeJoursEntreDates = (state: RootState) => state.dayCalendar.listeJoursEntreDates;
export const selectDayCalendarChargementListe = (state: RootState) => state.dayCalendar.chargementListeJoursEntreDates;

export const selectDayCalendarJourUnique = (state: RootState) => state.dayCalendar.jourUnique;
export const selectDayCalendarChargementJourUnique = (state: RootState) => state.dayCalendar.chargementJourUnique;

export const selectDayCalendarErreur = (state: RootState) => state.dayCalendar.erreur;
