import type { ReponseDayCalendar } from "@config/models/DayCalendar.model";
import { createSlice } from "@reduxjs/toolkit";
import {
  ajouterOuModifierUnJourThunk,
  recupererDesJoursEntreDatesThunk,
  recupererDetaisJourThunk,
} from "@config/store/slice/dayCalendar/dayCalendarThunks";
import type { ReturnMessageType } from "@config/models/shared.model";
import type { ContenuErreurAPI } from "@config/models/ErreurApi.model";

export interface DayCalendarState {
  messageAjout?: ReturnMessageType;
  listeJoursEntreDates?: ReponseDayCalendar[];
  chargementListeJoursEntreDates: boolean;
  jourUnique?: ReponseDayCalendar;
  chargementJourUnique: boolean;
  erreur?: ContenuErreurAPI;
}

const initState: DayCalendarState = {
  messageAjout: undefined,
  listeJoursEntreDates: undefined,
  chargementListeJoursEntreDates: false,
  jourUnique: undefined,
  chargementJourUnique: false,
  erreur: undefined,
};

export const daycalendarSlice = createSlice({
  name: "day-calendar",
  initialState: initState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(ajouterOuModifierUnJourThunk.pending, (state) => {
        state.messageAjout = undefined;
      })
      .addCase(ajouterOuModifierUnJourThunk.fulfilled, (state, action) => {
        state.messageAjout = action.payload;
      })
      .addCase(ajouterOuModifierUnJourThunk.rejected, (state, action) => {
        state.erreur = action.payload;
      })

      .addCase(recupererDesJoursEntreDatesThunk.pending, (state) => {
        state.listeJoursEntreDates = undefined;
        state.chargementListeJoursEntreDates = true;
      })
      .addCase(recupererDesJoursEntreDatesThunk.fulfilled, (state, action) => {
        state.listeJoursEntreDates = action.payload;
        state.chargementListeJoursEntreDates = false;
      })
      .addCase(recupererDesJoursEntreDatesThunk.rejected, (state, action) => {
        state.erreur = action.payload;
        state.chargementListeJoursEntreDates = false;
      })

      .addCase(recupererDetaisJourThunk.pending, (state) => {
        state.jourUnique = undefined;
        state.chargementJourUnique = true;
      })
      .addCase(recupererDetaisJourThunk.fulfilled, (state, action) => {
        state.jourUnique = action.payload;
        state.chargementJourUnique = false;
      })
      .addCase(recupererDetaisJourThunk.rejected, (state, action) => {
        state.erreur = action.payload;
        state.chargementJourUnique = false;
      });
  },
});

export const daycalendarReducer = daycalendarSlice.reducer;
