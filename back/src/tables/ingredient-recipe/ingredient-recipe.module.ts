import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { IngredientRecipeService } from '@ingredientRecipe/ingredient-recipe.service';
import { IngredientRecipe } from '@ingredientRecipe/entities/ingredient-recipe.entity';
import { RecipeModule } from '@recipe/recipe.module';
import { IngredientModule } from '@ingredient/ingredient.module';

@Module({
  imports: [TypeOrmModule.forFeature([IngredientRecipe]), IngredientModule],
  providers: [IngredientRecipeService],
  exports: [IngredientRecipeService],
})
export class IngredientRecipeModule {}
