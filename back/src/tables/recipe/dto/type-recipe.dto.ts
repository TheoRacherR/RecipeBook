import { TypeCategoryDto } from '@category/dto/type-category.dto';
import { DifficulteEnum } from '@enum/Difficulte.enum';
import { UnityEnum } from '@enum/Unity.enum';
import { TypeIngredientDto } from '@ingredient/dto/type-ingredient.dto';
import { IsArray, IsEnum, IsNotEmpty, IsNumber, IsString, ValidateNested } from '@nestjs/class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TypeStepDto } from '@step/dto/type-step.dto';
import { TypeTagDto } from '@tag/dto/type-tag.dto';
import { Type } from 'class-transformer';
import { TypeIngredientRecipeDto } from '@ingredient-recipe/dto/type-ingredient-recipe.dto';

export class TypeRecipeDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  id: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  nom: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  description: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  numberPeople: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  preparationTime: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  cookingTime: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(DifficulteEnum)
  difficulty: DifficulteEnum;

  @IsNotEmpty()
  @ApiProperty({
    type: TypeTagDto,
    isArray: true,
  })  
  @ValidateNested({ each: true })
  @Type(() => TypeTagDto)
  tags: TypeTagDto[];

  @IsNotEmpty()
  @ApiProperty({
    type: TypeCategoryDto,
    isArray: true,
  })  
  @ValidateNested({ each: true })
  @Type(() => TypeCategoryDto)
  category: TypeCategoryDto[];

  @IsNotEmpty()
  @ApiProperty({
    type: TypeIngredientRecipeDto,
    isArray: true,
  })
  @ValidateNested({ each: true })
  @Type(() => TypeIngredientRecipeDto)
  ingredientRecipe: TypeIngredientRecipeDto[];

  @IsNotEmpty()
  @ApiProperty({
    type: TypeStepDto,
    isArray: true,
  })  
  @ValidateNested({ each: true })
  @Type(() => TypeStepDto)
  step: TypeStepDto[];
}