import { TypeCategoryDto } from "@category/dto/type-category.dto";
import { ParamsRecipeDto } from "@recipe/dto/params-recipe.dto";
import { TypeRecipeDto } from "@recipe/dto/type-recipe.dto";

export const resizeArrayRecipe = (array: TypeRecipeDto[], params?: ParamsRecipeDto): TypeRecipeDto[] => {
  const parameters = params ?? { page: 1, size: 10};
  return array.slice((parameters.page -1) * parameters.size, parameters.page * parameters.size);
}

export const editByCategoryRecipe = (array: TypeRecipeDto[], categoriers: string[]): TypeRecipeDto[] => {
  if (categoriers.length === 0) {
    return array;
  }
  let arrayReturn: TypeRecipeDto[] = [];
  for (let recipeIndex = 0; recipeIndex < array.length; recipeIndex++) {
    for (let categoryIndex = 0; categoryIndex < categoriers.length; categoryIndex++) {
      if (array[recipeIndex].category.find((cat) => cat.id === categoriers[categoryIndex])) {
        arrayReturn.push(array[recipeIndex])
        break;
      }
    }    
  }
  return arrayReturn;
}