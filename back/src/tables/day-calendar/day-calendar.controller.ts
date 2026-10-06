import {
  Controller,
  Post,
  Body,
  HttpStatus,
  HttpException,
  Get,
  Param,
} from '@nestjs/common';
import { DayCalendarService } from '@day-calendar/day-calendar.service';
import { ApiBody, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { outputCreationDayCalendarMessage } from '@/mock/dayCalendar.mock';
import { ObjectDayCalendarDto } from '@day-calendar/dto/object-day-calendar.dto';
import { ReturnDataDayCalendarDto } from '@day-calendar/dto/return-data-day-calendar.dto';
import { ReturnListDataDayCalendarDto } from '@day-calendar/dto/return-list-data-day-calendar.dto';

@Controller('day-calendar')
export class DayCalendarController {
  constructor(private readonly dayCalendarService: DayCalendarService) {}

  @Post()
  @ApiOperation({ summary: "Ajout ou modification d'un jour du calendrier" })
  @ApiBody({ type: ObjectDayCalendarDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: outputCreationDayCalendarMessage.message,
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Erreur',
  })
  async create(@Body() objectDayCalendarDto: ObjectDayCalendarDto) {
    //TODO retunr data
    try {
      const search = await this.dayCalendarService.findOneByDate(
        objectDayCalendarDto.date,
      );
      if (search) {
        return this.dayCalendarService.update(search.id, objectDayCalendarDto);
      } else {
        return this.dayCalendarService.create(objectDayCalendarDto);
      }
    } catch (e) {
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('/month/:startDate/:endDate')
  @ApiOperation({ summary: 'Récupération des jours entre 2 dates' })
  @ApiResponse({ status: HttpStatus.OK, description: 'Succès' })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Erreur',
  })
  async findAllBetweenDates(
    @Param('startDate') startDate: Date,
    @Param('endDate') endDate: Date,
  ): Promise<ReturnListDataDayCalendarDto> {
    try {
      const allDays = await this.dayCalendarService.findAllByDate({
        startDate,
        endDate,
      });
      return {
        data: allDays,
      };
    } catch (e) {
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('/day/:date')
  @ApiOperation({ summary: "Récupération d'un jour du calendrier" })
  @ApiResponse({ status: HttpStatus.OK, description: 'Succès' })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Erreur',
  })
  async findDay(@Param('date') date: Date): Promise<ReturnDataDayCalendarDto> {
    try {
      const day = await this.dayCalendarService.findOneByDate(date);
      return {
        data: day,
      };
    } catch (e) {
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
