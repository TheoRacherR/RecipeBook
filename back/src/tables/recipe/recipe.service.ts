import { Injectable } from '@nestjs/common';
import { CreateRecipeDto } from '@recipe/dto/create-recipe.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Recipe } from '@recipe/entities/recipe.entity';
import { Like, Repository } from 'typeorm';
import { ReturnMessageTypeDto } from '@models/global.dto';
import {
  outputCreationRecipeMessage,
  outputRemoveRecipe,
} from '@/mock/recipe.mock';
import { TypeRecipeDto } from '@recipe/dto/type-recipe.dto';
import { Tag } from '@tag/entities/tag.entity';
import { TagService } from '@tag/tag.service';
import { StepService } from '@step/step.service';
import { Step } from '@step/entities/step.entity';
import { CategoryService } from '@category/category.service';
import { IngredientRecipe } from '@ingredient-recipe/entities/ingredient-recipe.entity';
import { IngredientRecipeService } from '@ingredient-recipe/ingredient-recipe.service';

@Injectable()
export class RecipeService {
  constructor(
    @InjectRepository(Recipe)
    private recipeRepository: Repository<Recipe>,
    readonly tagService: TagService,
    readonly stepService: StepService,
    readonly categoryService: CategoryService,
    readonly ingredientRecipeService: IngredientRecipeService,
  ) {}

  create = async (
    createRecipeDto: CreateRecipeDto,
  ): Promise<ReturnMessageTypeDto> => {
    const {
      category: categoryIds,
      ingredientRecipe: ingredientRecipeDtos,
      tags: tagDtos,
      step: stepDtos,
      ...recipeData
    } = createRecipeDto;

    const recipe = await this.recipeRepository.save({
      ...recipeData,
      category: categoryIds?.map((id) => ({ id })),
    } as Partial<Recipe>);

    if (ingredientRecipeDtos) {
      for (const ingredientRecipeDto of ingredientRecipeDtos) {
        await this.ingredientRecipeService.create({
          ...ingredientRecipeDto,
          ingredient: ingredientRecipeDto.ingredient,
          recipe,
        } as any);
      }
    }

    if (tagDtos) {
      for (const tagDto of tagDtos) {
        await this.tagService.create({
          ...tagDto,
          recipe,
        } as any);
      }
    }

    if (stepDtos) {
      for (const stepDto of stepDtos) {
        await this.stepService.create({
          ...stepDto,
          recipe,
        } as any);
      }
    }

    return { message: outputCreationRecipeMessage.message };
  };

  findOneById = async (id: string | undefined): Promise<TypeRecipeDto | null> => {
    if (id) {
      return await this.recipeRepository.findOneBy({ id });
    }
    return null;
  }

  findAll = async (): Promise<TypeRecipeDto[]> => {
    const recipes = await this.recipeRepository.find({
      relations: {
        category: true,
        ingredientRecipe: {
          ingredient: true,
        },
        tags: true,
        step: true,
      },
    });

    return recipes as unknown as TypeRecipeDto[];
  };

  findAllByText = async (text: string): Promise<TypeRecipeDto[]> => {
    const recipes = await this.recipeRepository.find({
      where: [
        { nom: Like(`%${text}%`) },
        { tags: { nom: Like(`%${text}%`) } },
        { category: { nom: Like(`%${text}%`) } },
      ],
      relations: {
        category: true,
        tags: true,
        ingredientRecipe: {
          ingredient: true,
        },
        step: true,
      },
    });

    return recipes as unknown as TypeRecipeDto[];
  };

  remove = async (id: string): Promise<ReturnMessageTypeDto> => {
    await this.recipeRepository.delete(id);
    return outputRemoveRecipe(id);
  };
}
