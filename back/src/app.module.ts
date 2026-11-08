import { DatabaseModule } from '@database/database.module';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RecipeModule } from '@recipe/recipe.module';
import { IngredientModule } from '@ingredient/ingredient.module';
import { CategoryModule } from '@category/category.module';
import { DayCalendarModule } from '@day-calendar/day-calendar.module';
import { TagModule } from '@tag/tag.module';
import { StepModule } from '@step/step.module';
import { IngredientRecipeModule } from './tables/ingredient-recipe/ingredient-recipe.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV === 'dev' ? 'dev' : 'production'}`,
    }),
    DatabaseModule,
    CategoryModule,
    RecipeModule,
    IngredientModule,
    DayCalendarModule,
    TagModule,
    StepModule,
    IngredientRecipeModule,
  ],
})
export class AppModule {}
