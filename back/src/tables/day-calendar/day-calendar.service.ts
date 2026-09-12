import { Injectable } from '@nestjs/common';
import { CreateDayCalendarDto } from './dto/create-day-calendar.dto';
import { UpdateDayCalendarDto } from './dto/update-day-calendar.dto';

@Injectable()
export class DayCalendarService {
  create(createDayCalendarDto: CreateDayCalendarDto) {
    return 'This action adds a new dayCalendar';
  }

  findAll() {
    return `This action returns all dayCalendar`;
  }

  findOne(id: number) {
    return `This action returns a #${id} dayCalendar`;
  }

  update(id: number, updateDayCalendarDto: UpdateDayCalendarDto) {
    return `This action updates a #${id} dayCalendar`;
  }

  remove(id: number) {
    return `This action removes a #${id} dayCalendar`;
  }
}
