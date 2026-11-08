import { DifficulteEnum } from '@enum/Difficulte.enum';
import { UnityEnum } from '@enum/Unity.enum';
import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Min,
  ValidateNested,
} from '@nestjs/class-validator';
import { Type } from "class-transformer";
import { ApiProperty } from '@nestjs/swagger';
import { CreateStepDto } from '@step/dto/create-step.dto';
import { CreateTagDto } from '@tag/dto/create-tag.dto';
import { CreateIngredientRecipeDto } from '@ingredient-recipe/dto/create-ingredient-recipe.dto';

export class CreateRecipeDto {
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
  @Min(1)
  numberPeople: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  preparationTime: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  cookingTime: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(DifficulteEnum)
  difficulty: DifficulteEnum;

  @ApiProperty()
  @IsOptional()
  @IsArray()
  category: string[];

  @IsOptional()
  @ApiProperty({
    type: CreateTagDto,
    isArray: true,
  })  
  @ValidateNested({ each: true })
  @Type(() => CreateTagDto)
  tags: CreateTagDto[];

  @IsOptional()
  @ApiProperty({
    type: CreateIngredientRecipeDto,
    isArray: true,
  })
  @ValidateNested({ each: true })
  @Type(() => CreateIngredientRecipeDto)
  ingredientRecipe: CreateIngredientRecipeDto[];

  @IsOptional()
  @ApiProperty({
    type: CreateStepDto,
    isArray: true,
  })
  @ValidateNested({ each: true })
  @Type(() => CreateStepDto)
  step: CreateStepDto[];
}
