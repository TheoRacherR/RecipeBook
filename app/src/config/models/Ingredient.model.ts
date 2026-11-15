import type { CategoryType } from "@config/models/Category.model";

export interface IngredientType {
  id: string;
  nom: string;
  category: CategoryType;
}

export interface IngredientCreation {
  nom: string;
  category?: CategoryType;
}