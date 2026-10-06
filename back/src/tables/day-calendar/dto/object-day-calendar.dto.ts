import { IsDate, IsNotEmpty, IsOptional, IsString } from '@nestjs/class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ObjectDayCalendarDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsDate()
  date: Date;

  @ApiProperty()
  @IsOptional()
  @IsString()
  recipeLunchId?: string;

  @ApiProperty()
  @IsOptional()
  @IsString()
  recipeEveningId?: string;
}
