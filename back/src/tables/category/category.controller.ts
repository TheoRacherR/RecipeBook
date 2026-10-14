import { Controller, Get, HttpStatus, HttpException } from '@nestjs/common';
import { CategoryService } from '@category/category.service';
import { ApiOperation, ApiResponse } from '@nestjs/swagger';
import { TypeCategoryDto } from '@category/dto/type-category.dto';

@Controller('category')
export class CategoryController {
  constructor(private readonly categoryService: CategoryService) {}

  @Get()
  @ApiOperation({ summary: 'Récupération des recettes par liste' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Succès', type: TypeCategoryDto })
  @ApiResponse({ status: HttpStatus.INTERNAL_SERVER_ERROR, description: 'Erreur' })
  async findAll (): Promise<TypeCategoryDto[]> {
    try {
      return await this.categoryService.findAllLimitedType();
    } catch (e) {
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
