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
import { Category } from '@category/entities/category.entity';

@Injectable()
export class RecipeService {
  constructor(
    @InjectRepository(Recipe)
    private recipeRepository: Repository<Recipe>,
    readonly tagService: TagService,
    readonly stepService: StepService,
    readonly categoryService: CategoryService,
  ) {}

  create = async (
    createRecipeDto: CreateRecipeDto,
  ): Promise<ReturnMessageTypeDto> => {
    const {
      category: categoryIds,
      ingredient: ingredientIds,
      ...recipeData
    } = createRecipeDto;

    const recipe = await this.recipeRepository.save({
      ...recipeData,
      category: categoryIds?.map((id) => ({ id })),
      ingredient: ingredientIds?.map((id) => ({ id })),
    });

    const tagListe: Tag[] = [];
    const stepListe: Step[] = [];
    if (createRecipeDto.tags) {
      for (let index = 0; index < createRecipeDto.tags.length; index++) {
        const tag = new Tag();
        tag.nom = createRecipeDto.tags[index].nom;
        tag.recipe = recipe;
        await this.tagService.create(tag);
        tagListe.push(tag);
      }
    }
    if (createRecipeDto.step) {
      for (let index = 0; index < createRecipeDto.step.length; index++) {
        const step = new Step();
        step.order = createRecipeDto.step[index].order;
        step.description = createRecipeDto.step[index].description;
        step.recipe = recipe;
        await this.stepService.create(step);
        stepListe.push(step);
      }
    }
    return { message: outputCreationRecipeMessage.message };
  };

  findAll = async (): Promise<TypeRecipeDto[]> => {
    return await this.recipeRepository.find({
      select: {
        id: true,
        nom: true,
        description: true,
        numberPeople: true,
        preparationTime: true,
        cookingTime: true,
        difficulte: true,
        unity: true,
        tags: true,
        category: true,
        ingredient: true,
        step: true,
      },
    });
  };

  findAllByText = async (text: string): Promise<TypeRecipeDto[]> => {
    return await this.recipeRepository.find({
      where: [
        { nom: Like(`%${text}%`) || Like(`${text}%`) || Like(`%${text}`) },
        {
          tags: {
            nom: Like(`%${text}%`) || Like(`${text}%`) || Like(`%${text}`),
          },
        },
        {
          category: {
            nom: Like(`%${text}%`) || Like(`${text}%`) || Like(`%${text}`),
          },
        },
      ],
      select: {
        category: true,
      }
    });
  };

  remove = async (id: string): Promise<ReturnMessageTypeDto> => {
    await this.recipeRepository.delete(id);
    return outputRemoveRecipe(id);
  };
}
