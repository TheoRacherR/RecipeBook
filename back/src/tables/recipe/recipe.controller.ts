import {
  Controller,
  Post,
  Body,
  Param,
  Delete,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { RecipeService } from '@recipe/recipe.service';
import { CreateRecipeDto } from '@recipe/dto/create-recipe.dto';
import { ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import {
  outputCreationRecipeMessage,
  outputRemoveRecipe,
} from '@/mock/recipe.mock';
import { editByCategoryRecipe, resizeArrayRecipe } from '@utils/shared';
import { ParamsRecipeDto } from '@recipe/dto/params-recipe.dto';
import { ReturnDataRecipeDto } from '@recipe/dto/return-data-recipe.dto';
import { ReturnMessageTypeDto } from '@models/global.dto';

@Controller('recipe')
export class RecipeController {
  constructor(private readonly recipeService: RecipeService) {}

  @Post()
  @ApiOperation({ summary: "Création d'une recette" })
  @ApiBody({ type: CreateRecipeDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: outputCreationRecipeMessage.message,
    type: CreateRecipeDto
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Erreur',
  })
  async create(
    @Body() createRecipeDto: CreateRecipeDto,
  ): Promise<ReturnMessageTypeDto> {
    try {
      return this.recipeService.create(createRecipeDto);
    } catch (e) {
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post('/liste')
  @ApiOperation({ summary: 'Récupération des recettes par liste' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Succès', type: ReturnDataRecipeDto })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Erreur',
  })
  async findAllByParams(
    @Body() params: ParamsRecipeDto,
  ): Promise<ReturnDataRecipeDto> {
    try {
      const allRecipes = await this.recipeService.findAll();
      const recipiesFormatedByCategory = editByCategoryRecipe(allRecipes, params.category);
      const recipesResized = resizeArrayRecipe(recipiesFormatedByCategory, params);
      return {
        params: {
          ...params,
          totalLength: recipiesFormatedByCategory.length,
        },
        data: recipesResized,
      };
    } catch (e) {
      throw new HttpException(`Error: ${e}`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post('/recherche/:text')
  @ApiOperation({ summary: 'Recherche des recettes par le texte' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Succès', type: ReturnDataRecipeDto })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Erreur',
  })
  async findAllByText(
    @Param('text') text: string,
    @Body() params: ParamsRecipeDto,
  ): Promise<ReturnDataRecipeDto> {
    try {
      const recipies = await this.recipeService.findAllByText(text);
      const recipiesFormatedByCategory = editByCategoryRecipe(recipies, params.category);
      const recipesResized = resizeArrayRecipe(recipiesFormatedByCategory, params);
      return {
        params: {
          ...params,
          totalLength: recipiesFormatedByCategory.length,
        },
        data: recipesResized,
      };
    } catch (e) {
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Post('/recherche/')
  @ApiOperation({ summary: 'Recherche des recettes avec texte vide' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Succès', type: ReturnDataRecipeDto })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Erreur',
  })
  async findAll(
    @Body() params: ParamsRecipeDto,
  ): Promise<ReturnDataRecipeDto> {
    try {
      const recipies = await this.recipeService.findAll();
      const recipiesFormatedByCategory = editByCategoryRecipe(recipies, params.category);
      const recipesResized = resizeArrayRecipe(recipiesFormatedByCategory, params);
      return {
        params: {
          ...params,
          totalLength: recipiesFormatedByCategory.length,
        },
        data: recipesResized,
      };
    } catch (e) {
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: "Suppression d'une recette" })
  @ApiResponse({ status: 200, description: outputRemoveRecipe('uuid').message, type: ReturnMessageTypeDto })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Erreur',
  })
  remove(@Param('id') id: string) {
    try {
      return this.recipeService.remove(id);
    } catch (e) {
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
