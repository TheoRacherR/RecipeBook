import type { DaysEnum, MonthEnum } from "@enums/Calendar.enum";
import type { RecipeInterface } from "@models/Recipe.model";

export interface DayInterface {
  date: Date;
  // day: DayObjectInterface;
  // month: MonthObjectInterface;
  recipes: RecipeInterface[]
  selected: boolean;
  transparent: boolean;
}

export interface DayObjectInterface {
  libelle: string;
  enum: DaysEnum;
}

export interface MonthObjectInterface {
  libelle: string;
  enum: MonthEnum;
}