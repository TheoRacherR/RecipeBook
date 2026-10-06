import { TypeCategoryDto } from "@category/dto/type-category.dto";
import { Category } from "@category/entities/category.entity";
import { UnityEnum } from "@enum/Unity.enum";
import { IsEnum, IsNotEmpty, IsString } from '@nestjs/class-validator';
import { ApiProperty } from "@nestjs/swagger";

export class TypeIngredientDto {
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
  @IsEnum(UnityEnum)
  unity: UnityEnum;

  @ApiProperty()
  @IsNotEmpty()
  category: TypeCategoryDto;
}
