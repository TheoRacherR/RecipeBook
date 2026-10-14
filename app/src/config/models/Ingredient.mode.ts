import type { CategoryType } from "@config/models/Category.model";

export interface IngredientType {
  id: string;
  nom: string;
  unity: string;
  category: CategoryType;
}

export interface IngredientCreation {
  nom: string;
  unity: string;
  category: CategoryType;
}