import { Module } from '@nestjs/common';
import { IngredientService } from '@ingredient/ingredient.service';
import { IngredientController } from '@ingredient/ingredient.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CategoryModule } from '@category/category.module';
import { Ingredient } from '@ingredient/entities/ingredient.entity';
import { IngredientRecipeModule } from '@ingredient-recipe/ingredient-recipe.module';

@Module({
  imports: [TypeOrmModule.forFeature([Ingredient]), CategoryModule],
  controllers: [IngredientController],
  providers: [IngredientService],
  exports: [IngredientService],
})
export class IngredientModule {}
