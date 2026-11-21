import { TypeCategoryDto } from '@category/dto/type-category.dto';
import { IsArray, IsNotEmpty, IsNumber, IsOptional, Min, ValidateNested } from '@nestjs/class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
export class ParamsRecipeDto {
  @ApiProperty()
  @IsOptional()
  @IsArray()
  category: string[];

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  @Min(1)
  page: number;

  @ApiProperty()
  @IsNotEmpty()
  @IsNumber()
  @Min(10)
  size: number;

  @ApiProperty()
  @IsOptional()
  @IsNumber()
  totalLength: number;
}