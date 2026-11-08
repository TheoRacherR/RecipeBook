import { Injectable } from '@nestjs/common';
import { CreateIngredientRecipeDto } from '@ingredientRecipe/dto/create-ingredient-recipe.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { IngredientRecipe } from './entities/ingredient-recipe.entity';
import { Repository } from 'typeorm';
import { ReturnMessageTypeDto } from '@models/global.dto';
import { outputCreationIngredientRecipeMessage, outputRemoveIngredientRecipe } from '@/mock/ingredientRecipe.mock';

@Injectable()
export class IngredientRecipeService {
  constructor(
    @InjectRepository(IngredientRecipe)
    private ingredientRecipeRepository: Repository<IngredientRecipe>,
  ) {}

  create = async (
    createIngredientRecipe:
      CreateIngredientRecipeDto,
  ): Promise<ReturnMessageTypeDto> => {
    const { ingredient, recipe, ...ingredientRecipeData } =
      createIngredientRecipe as CreateIngredientRecipeDto & Partial<IngredientRecipe>;

    await this.ingredientRecipeRepository.save({
      ...ingredientRecipeData,
      ingredient: ingredient && typeof ingredient === 'string' ? { id: ingredient } : ingredient,
      recipe,
    } as Partial<IngredientRecipe>);

    return { message: outputCreationIngredientRecipeMessage.message };
  };
}
