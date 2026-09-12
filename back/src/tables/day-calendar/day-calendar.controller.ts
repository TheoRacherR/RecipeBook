import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DayCalendarService } from './day-calendar.service';
import { CreateDayCalendarDto } from './dto/create-day-calendar.dto';
import { UpdateDayCalendarDto } from './dto/update-day-calendar.dto';

@Controller('day-calendar')
export class DayCalendarController {
  constructor(private readonly dayCalendarService: DayCalendarService) {}

  @Post()
  create(@Body() createDayCalendarDto: CreateDayCalendarDto) {
    return this.dayCalendarService.create(createDayCalendarDto);
  }

  @Get()
  findAll() {
    return this.dayCalendarService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.dayCalendarService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDayCalendarDto: UpdateDayCalendarDto) {
    return this.dayCalendarService.update(+id, updateDayCalendarDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.dayCalendarService.remove(+id);
  }
}
