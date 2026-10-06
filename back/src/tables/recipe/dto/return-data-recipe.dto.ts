import { IsArray, IsNotEmpty, ValidateNested } from '@nestjs/class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ParamsRecipeDto } from '@recipe/dto/params-recipe.dto';
import { TypeRecipeDto } from '@recipe/dto/type-recipe.dto';
import { Type } from 'class-transformer';

export class ReturnDataRecipeDto {
  @IsNotEmpty()
  @ApiProperty({
    type: ParamsRecipeDto,
  })  
  @ValidateNested({ each: true })
  @Type(() => ParamsRecipeDto)
  params: ParamsRecipeDto;

  @IsNotEmpty()
  @ApiProperty({
    type: TypeRecipeDto,
    isArray: true,
  })  
  @ValidateNested({ each: true })
  @Type(() => TypeRecipeDto)
  data: TypeRecipeDto[];
}