import type { UnityEnum } from "@config/enums/Unity.enum";
import type { CategoryType } from "@config/models/Category.model";

export interface IngredientType {
  id: string;
  nom: string;
  unity: UnityEnum;
  category: CategoryType;
}

export interface IngredientCreation {
  nom: string;
  unity: UnityEnum;
  category: CategoryType;
}