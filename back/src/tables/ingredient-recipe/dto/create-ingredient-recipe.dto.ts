import { UnityEnum } from "@enum/Unity.enum";
import { IsEnum, IsNotEmpty, IsNumber, IsString, Min } from '@nestjs/class-validator';
import { ApiProperty } from "@nestjs/swagger";

export class CreateIngredientRecipeDto {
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
  @IsString()
  ingredient: string;
}
