import { IsDateString, IsNotEmpty, IsOptional, IsString, ValidateNested } from '@nestjs/class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TypeRecipeDto } from '@recipe/dto/type-recipe.dto';
import { Type } from 'class-transformer';

export class TypeDayCalendarDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  id: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsDateString()
  date: Date;

  @ApiProperty()
  @IsOptional()
  @ApiProperty({
    type: TypeRecipeDto,
  })  
  @ValidateNested({ each: true })
  @Type(() => TypeRecipeDto)
  recipeLunch?: TypeRecipeDto;

  @ApiProperty()
  @IsOptional()
  @ApiProperty({
    type: TypeRecipeDto,
  })  
  @ValidateNested({ each: true })
  @Type(() => TypeRecipeDto)
  recipeEvening?: TypeRecipeDto;
}