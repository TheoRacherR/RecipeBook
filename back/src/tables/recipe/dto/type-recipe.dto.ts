import { TypeCategoryDto } from '@category/dto/type-category.dto';
import { DifficulteEnum } from '@enum/Difficulte.enum';
import { UnityEnum } from '@enum/Unity.enum';
import { TypeIngredientDto } from '@ingredient/dto/type-ingredient.dto';
import { IsArray, IsEnum, IsNotEmpty, IsNumber, IsString, ValidateNested } from '@nestjs/class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TypeStepDto } from '@step/dto/type-step.dto';
import { TypeTagDto } from '@tag/dto/type-tag.dto';
import { Type } from 'class-transformer';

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
  difficulte: DifficulteEnum;

  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(UnityEnum)
  unity: UnityEnum;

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
    type: TypeIngredientDto,
    isArray: true,
  })  
  @ValidateNested({ each: true })
  @Type(() => TypeIngredientDto)
  ingredient: TypeIngredientDto[];

  @IsNotEmpty()
  @ApiProperty({
    type: TypeStepDto,
    isArray: true,
  })  
  @ValidateNested({ each: true })
  @Type(() => TypeStepDto)
  step: TypeStepDto[];
}