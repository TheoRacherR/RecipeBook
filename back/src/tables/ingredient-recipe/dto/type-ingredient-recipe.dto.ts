import { TypeCategoryDto } from "@category/dto/type-category.dto";
import { Category } from "@category/entities/category.entity";
import { UnityEnum } from "@enum/Unity.enum";
import { TypeIngredientDto } from "@ingredient/dto/type-ingredient.dto";
import { IsEnum, IsNotEmpty, IsNumber, IsString, Min, ValidateNested } from '@nestjs/class-validator';
import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";

export class TypeIngredientRecipeDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  id: string;
  
  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  quantity: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(UnityEnum)
  unity: UnityEnum;

  @IsNotEmpty()
  @ApiProperty({
    type: TypeIngredientDto,
  })  
  @ValidateNested({ each: true })
  @Type(() => TypeIngredientDto)
  ingredient: TypeIngredientDto;
}
