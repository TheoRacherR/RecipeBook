import { IsOptional, ValidateNested } from '@nestjs/class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TypeDayCalendarDto } from '@day-calendar/dto/type-day-calendar.dto';
import { Type } from 'class-transformer';

export class ReturnDataDayCalendarDto {
  @IsOptional()
  @ApiProperty({
    type: TypeDayCalendarDto,
  })  
  @ValidateNested({ each: true })
  @Type(() => TypeDayCalendarDto)
  data: TypeDayCalendarDto | null;
}