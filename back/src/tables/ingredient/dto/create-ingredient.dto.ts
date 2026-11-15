import { TypeCategoryDto } from "@category/dto/type-category.dto";
import { UnityEnum } from "@enum/Unity.enum";
import { IsEnum, IsNotEmpty, IsOptional, IsString, ValidateNested } from '@nestjs/class-validator';
import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";

export class CreateIngredientDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  nom: string;

  @IsOptional()
  @ApiProperty({
    type: TypeCategoryDto,
  })  
  @ValidateNested({ each: true })
  @Type(() => TypeCategoryDto)
  category: TypeCategoryDto;
}
