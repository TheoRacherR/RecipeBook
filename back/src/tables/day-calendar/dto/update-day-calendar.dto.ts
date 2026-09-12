import { PartialType } from '@nestjs/swagger';
import { CreateDayCalendarDto } from './create-day-calendar.dto';

export class UpdateDayCalendarDto extends PartialType(CreateDayCalendarDto) {}
