import type { UnityEnum } from "@config/enums/Unity.enum";

export interface IngredientRecipeType {
  id: string;
  quantity: number;
  unity: UnityEnum;
  ingredient: string;
}

export interface IngredientRecipeCreation {
  quantity: number;
  unity?: UnityEnum;
  ingredient?: {
    id: string;
    label: string;
  };
}