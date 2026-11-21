import type { StepCreationType, StepType } from "@config/models/Step.model";
import type { CategoryType } from "@config/models/Category.model";
import type { TagType, TagCreation } from "@config/models/Tag.model";
import type { DifficulteEnum } from "@config/enums/Difficulte.enum";
import type {
  IngredientRecipeCreation,
  IngredientRecipeType,
} from "@config/models/IngredientRecipe.model";

export interface AjoutRecipe {
  nom: string;
  description: string;
  numberPeople: number;
  preparationTime: number;
  cookingTime: number;
  difficulty: DifficulteEnum;
  category: string[];
  tags: TagCreation[];
  ingredient: IngredientRecipeCreation[];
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
  difficulty: DifficulteEnum;
  tags: TagType[];
  category: CategoryType[];
  ingredient: IngredientRecipeType[];
  step: StepType[];
}

export interface ReponseRecipe {
  data: ReponseRecipeData[];
  params: {
    page: number;
    size: number;
    totalLength: number;
  };
}
