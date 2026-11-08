import { Module } from '@nestjs/common';
import { RecipeService } from '@recipe/recipe.service';
import { RecipeController } from '@recipe/recipe.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Recipe } from '@recipe/entities/recipe.entity';
import { CategoryModule } from '@category/category.module';
import { TagModule } from '@tag/tag.module';
import { DayCalendarModule } from '@day-calendar/day-calendar.module';
import { StepModule } from '@step/step.module';
import { IngredientRecipeModule } from '@ingredient-recipe/ingredient-recipe.module';

@Module({
  imports: [TypeOrmModule.forFeature([Recipe]), CategoryModule, TagModule, DayCalendarModule, StepModule, IngredientRecipeModule],
  controllers: [RecipeController],
  providers: [RecipeService],
  exports: [RecipeService],
})
export class RecipeModule {}
