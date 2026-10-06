import { TypeCategoryEnum } from "@enum/TypeCategory.enum";
import { IsEnum, IsNotEmpty, IsString } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class TypeCategoryDto {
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
  @IsEnum(TypeCategoryEnum)
  type: TypeCategoryEnum;
}