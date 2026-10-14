import type { IngredientType } from "@config/models/Ingredient.mode";
import type { StepCreationType, StepType } from "@config/models/Step.model";
import type { CategoryType } from "@config/models/Category.model";
import type { TagType, TagCreation } from "@config/models/Tag.model";
import type { UnityEnum } from "@config/enums/Unity.enum";
import type { DifficulteEnum } from "@config/enums/Difficulte.enum";

export interface AjoutRecipe {
  nom: string;
  description: string;
  numberPeople: number;
  preparationTime: number;
  cookingTime: number;
  difficulte: DifficulteEnum;
  unity: UnityEnum;
  category: string[];
  tags: TagCreation[];
  ingredient: string[];
  step: StepCreationType[];
}

export interface ListeRecipe {
  category: string[];
  page: number;
  size: number;
}

export interface ReponseRecipeData {
  id: string;
  nom: string;
  description: string;
  numberPeople: number;
  preparationTime: number;
  cookingTime: number;
  difficulte: DifficulteEnum;
  unity: UnityEnum;
  tags: TagType[];
  category: CategoryType[];
  ingredient: IngredientType[];
  step: StepType[];
}

export interface ReponseRecipe {
  data: ReponseRecipeData[];
  params: {
    page: number;
    size: number;
  };
}
