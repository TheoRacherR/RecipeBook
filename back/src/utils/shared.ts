import { TypeCategoryDto } from "@category/dto/type-category.dto";
import { ParamsRecipeDto } from "@recipe/dto/params-recipe.dto";
import { TypeRecipeDto } from "@recipe/dto/type-recipe.dto";

export const resizeArrayRecipe = (array: TypeRecipeDto[], params?: ParamsRecipeDto): TypeRecipeDto[] => {
  const parameters = params ?? { page: 1, size: 10};
  return array.slice((parameters.page -1) * parameters.size, parameters.page * parameters.size);
}

export const editByCategoryRecipe = (array: TypeRecipeDto[], category?: TypeCategoryDto): TypeRecipeDto[] => {
  if (!category) {
    return array;
  }
  return array.filter((el) => el.category.includes(category));
}