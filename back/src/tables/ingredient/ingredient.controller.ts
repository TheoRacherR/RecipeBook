import { Controller, Get, Param, Delete, HttpException, HttpStatus, Post, Body } from '@nestjs/common';
import { IngredientService } from '@ingredient/ingredient.service';
import { ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { outputCreationIngredientMessage, outputRemoveIngredient } from '@/mock/ingredient.mock';
import { TypeIngredientDto } from '@ingredient/dto/type-ingredient.dto';
import { CreateIngredientDto } from '@ingredient/dto/create-ingredient.dto';

@Controller('ingredient')
export class IngredientController {
  constructor(private readonly ingredientService: IngredientService) {}

  @Post()
  @ApiOperation({ summary: 'Création d\'un ingrédient' })
  @ApiBody({ type: CreateIngredientDto })
  @ApiResponse({ status: HttpStatus.CREATED, description: outputCreationIngredientMessage.message })
  @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: 'Erreur' })
  async create(@Body() createIngredientDto: CreateIngredientDto) {
    try {
      return this.ingredientService.create(createIngredientDto);
    } catch (e) {
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }


  @Get()
  @ApiOperation({ summary: 'Liste des ingrédients' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Succès' })
  @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: 'Erreur' })
  async findAllByText (): Promise<TypeIngredientDto[]> {
    try {
      return await this.ingredientService.findAll();
    } catch (e) {
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Suppression d\'un ingrédient' })
  @ApiResponse({ status: 200, description: outputRemoveIngredient('uuid').message })
  @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: 'Erreur' })
  remove(@Param('id') id: string) {
    try {
      return this.ingredientService.remove(id);
    } catch (e) {
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
