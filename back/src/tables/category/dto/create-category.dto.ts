import { TypeCategoryEnum } from "@enum/TypeCategory.enum";
import { IsEnum, IsNotEmpty, IsString } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateCategoryDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  nom: string;

  @ApiProperty()
  @IsNotEmpty()
  @IsEnum(TypeCategoryEnum)
  type: TypeCategoryEnum;
}