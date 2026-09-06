import { DatabaseModule } from '@database/database.module';
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { RecipeModule } from './recipe/recipe.module';
import { IngredientModule } from './ingredient/ingredient.module';
import { CategoryModule } from './category/category.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: `.env.${process.env.NODE_ENV === 'dev' ? 'dev' : 'production'}`,
    }),
    DatabaseModule,
    RecipeModule,
    IngredientModule,
    CategoryModule,
  ],
})
export class AppModule {}
