import type { ReponseRecipeData } from "@config/models/Recipe.model";

export interface ReponseDayCalendar {
  id: string;
  date: Date;
  recipeLunch: ReponseRecipeData;
  recipeEvening: ReponseRecipeData;
}

export interface DayCalendarCreation {
  date: Date;
  recipeLunchId?: string;
  recipeEveningId?: string;
}
