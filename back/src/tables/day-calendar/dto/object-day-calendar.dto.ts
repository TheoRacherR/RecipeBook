import { IsDateString, IsNotEmpty, IsOptional, IsString } from '@nestjs/class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ObjectDayCalendarDto {
  @ApiProperty()
  @IsNotEmpty()
  @IsDateString()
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
