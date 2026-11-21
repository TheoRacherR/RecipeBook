import { QueryKeys } from "@config/constants/QueryKeys";
import type { DayCalendarCreation, ReponseDayCalendar } from "@config/models/DayCalendar.model";
import {
  ajouterOuModifierUnJour as ajouterOuModifierUnJourService,
  recupererDesJoursEntreDates as recupererDesJoursEntreDatesService,
  recupererDetaisJour as recupererDetaisJourService,
} from "@config/services/day-calendar.service";
import { createAppAsyncThunk } from "@config/store/createAppAsyncThunk";
import { CustomError } from "@config/utils/customError";
import { queryClient } from "@config/utils/queryClient";
import type { AxiosError } from "axios";

export const ajouterOuModifierUnJourThunk = createAppAsyncThunk<
  ReponseDayCalendar,
  DayCalendarCreation
>("dayCalendar/ajouterOuModifierUnJour", async (payload, { rejectWithValue }) => {
  try {
    return await queryClient.query({
      queryKey: [QueryKeys.ajouterOuModifierUnJour],
      queryFn: () => ajouterOuModifierUnJourService(payload),
    });
  } catch (err) {
    return rejectWithValue(CustomError.fromError(err as AxiosError));
  }
});

export const recupererDesJoursEntreDatesThunk = createAppAsyncThunk<
  ReponseDayCalendar[],
  { startDate: number, endDate: number }
>("dayCalendar/recupererDesJoursEntreDates", async ({ startDate, endDate }, { rejectWithValue }) => {
  try {
    return await queryClient.query({
      queryKey: [QueryKeys.recupererDesJoursEntreDates],
      queryFn: () => recupererDesJoursEntreDatesService(startDate, endDate),
    });
  } catch (err) {
    return rejectWithValue(CustomError.fromError(err as AxiosError));
  }
});

export const recupererDetaisJourThunk = createAppAsyncThunk<
  ReponseDayCalendar,
  number
>("dayCalendar/recupererDetaisJour", async (date, { rejectWithValue }) => {
  try {
    return await queryClient.query({
      queryKey: [QueryKeys.recupererDetaisJour],
      queryFn: () => recupererDetaisJourService(date),
    });
  } catch (err) {
    return rejectWithValue(CustomError.fromError(err as AxiosError));
  }
});
