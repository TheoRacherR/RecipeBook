import { Injectable } from '@nestjs/common';
import { CreateRecipeDto } from '@recipe/dto/create-recipe.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Recipe } from '@recipe/entities/recipe.entity';
import { Like, Repository } from 'typeorm';
import { ReturnMessageType } from '@models/Global.model';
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
  ): Promise<ReturnMessageType> => {
    const {
      category: categoryIds,
      ingredient: ingredientIds,
      ...recipeData
    } = createRecipeDto;

    const recipe = await this.recipeRepository.insert({
      ...recipeData,
      category: createRecipeDto.category?.map((id) => ({ id })),
      ingredient: createRecipeDto.ingredient?.map((id) => ({ id })),
    });

    const tagListe: Tag[] = [];
    const stepListe: Step[] = [];
    if (createRecipeDto.tags) {
      for (let index = 0; index < createRecipeDto.tags.length; index++) {
        const tag = new Tag();
        tag.nom = createRecipeDto.tags[index].nom;
        tag.recipe = recipe.identifiers[0].id;
        await this.tagService.create(tag);
        tagListe.push(tag);
      }
    }
    if (createRecipeDto.step) {
      for (let index = 0; index < createRecipeDto.step.length; index++) {
        const step = new Step();
        step.description = createRecipeDto.step[index].description;
        step.recipe = recipe.identifiers[0].id;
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
      ],
    });
  };

  remove = async (id: string): Promise<ReturnMessageType> => {
    await this.recipeRepository.delete(id);
    return outputRemoveRecipe(id);
  };
}
