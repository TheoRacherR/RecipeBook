import { IsNotEmpty, IsString } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger";

export class CreateTagDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  nom: string;
}