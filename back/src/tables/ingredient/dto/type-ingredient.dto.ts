import { TypeCategoryDto } from "@category/dto/type-category.dto";
import { IsNotEmpty, IsOptional, IsString } from '@nestjs/class-validator';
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
  @IsOptional()
  category?: TypeCategoryDto;
}
