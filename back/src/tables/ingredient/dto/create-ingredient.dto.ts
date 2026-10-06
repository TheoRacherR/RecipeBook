import { TypeCategoryDto } from "@category/dto/type-category.dto";
import { Category } from "@category/entities/category.entity";
import { UnityEnum } from "@enum/Unity.enum";
import { IsEnum, IsNotEmpty, IsString, ValidateNested } from '@nestjs/class-validator';
import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";

export class CreateIngredientDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  nom: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(UnityEnum)
  unity: UnityEnum;

  @IsNotEmpty()
  @ApiProperty({
    type: TypeCategoryDto,
  })  
  @ValidateNested({ each: true })
  @Type(() => TypeCategoryDto)
  category: TypeCategoryDto;
}
