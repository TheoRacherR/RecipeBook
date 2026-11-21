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
import { TypeDayCalendarDto } from '@day-calendar/dto/type-day-calendar.dto';

@Controller('day-calendar')
export class DayCalendarController {
  constructor(private readonly dayCalendarService: DayCalendarService) {}

  @Post()
  @ApiOperation({ summary: "Ajout ou modification d'un jour du calendrier" })
  @ApiBody({ type: ObjectDayCalendarDto })
  @ApiResponse({
    status: HttpStatus.CREATED,
    description: outputCreationDayCalendarMessage.message,
    type: TypeDayCalendarDto,
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Erreur',
  })
  async create(@Body() objectDayCalendarDto: ObjectDayCalendarDto) {
    try {
      const dayFound = await this.dayCalendarService.findOneByDate(
        new Date(objectDayCalendarDto.date).getTime(),
      );
      console.log('first');
      if (dayFound) {
        return this.dayCalendarService.update(
          dayFound.id,
          objectDayCalendarDto,
        );
      } else {
        console.log('second');
        return this.dayCalendarService.create(objectDayCalendarDto);
      }
    } catch (e) {
      console.log(e);
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('/month/:startDate/:endDate')
  @ApiOperation({ summary: 'Récupération des jours entre 2 dates' })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Succès',
    type: TypeDayCalendarDto,
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Erreur',
  })
  async findAllBetweenDates(
    @Param('startDate') startDate: number,
    @Param('endDate') endDate: number,
  ): Promise<TypeDayCalendarDto[]> {
    try {
      return await this.dayCalendarService.findAllByDate({
        startDate,
        endDate,
      });
    } catch (e) {
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }

  @Get('/day/:date')
  @ApiOperation({ summary: "Récupération d'un jour du calendrier" })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Succès',
    type: TypeDayCalendarDto,
  })
  @ApiResponse({
    status: HttpStatus.INTERNAL_SERVER_ERROR,
    description: 'Erreur',
  })
  async findDay(@Param('date') date: number): Promise<TypeDayCalendarDto> {
    try {
      const response = await this.dayCalendarService.findOneByDate(date);
      if (!response) {
        throw new HttpException('error, not found', HttpStatus.NOT_FOUND);
      }
      return response;
    } catch (e) {
      if (
        e instanceof HttpException &&
        e.getStatus() === HttpStatus.NOT_FOUND
      ) {
        throw new HttpException('Error, not found', HttpStatus.NOT_FOUND);
      }
      throw new HttpException(`Error`, HttpStatus.INTERNAL_SERVER_ERROR);
    }
  }
}
