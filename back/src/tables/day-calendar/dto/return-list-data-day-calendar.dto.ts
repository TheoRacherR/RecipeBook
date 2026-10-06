import { IsNotEmpty, ValidateNested } from '@nestjs/class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { TypeDayCalendarDto } from '@day-calendar/dto/type-day-calendar.dto';
import { Type } from 'class-transformer';

export class ReturnListDataDayCalendarDto {
  @IsNotEmpty()
  @ApiProperty({
    type: TypeDayCalendarDto,
    isArray: true,
  })  
  @ValidateNested({ each: true })
  @Type(() => TypeDayCalendarDto)
  data: TypeDayCalendarDto[];
}