import { IsArray, IsNotEmpty, IsNumber, IsOptional, IsString, Min, ValidateNested } from "@nestjs/class-validator";
import { ApiProperty } from "@nestjs/swagger";
import { Type } from "class-transformer";

export class ParamsBaseDto {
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
}

export class ReturnMessageTypeDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsString()
  message: string;
}

export class ReturnDataDto {
  @IsOptional()
  @ApiProperty({
    type: ParamsBaseDto,
    isArray: true,
  })  
  @ValidateNested({ each: true })
  @Type(() => ParamsBaseDto)
  params?: ParamsBaseDto;

  @ApiProperty()
  @IsArray()
  data: unknown[];
}