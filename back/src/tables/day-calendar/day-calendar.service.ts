import { Injectable } from '@nestjs/common';
import { ObjectDayCalendarDto } from '@day-calendar/dto/object-day-calendar.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { DayCalendar } from '@day-calendar/entities/day-calendar.entity';
import { Between, Repository } from 'typeorm';
import { TypeDayCalendarDto } from '@day-calendar/dto/type-day-calendar.dto';

@Injectable()
export class DayCalendarService {
  constructor(
    @InjectRepository(DayCalendar)
    private dayCalendarRepository: Repository<DayCalendar>,
  ) {}

  create = async (createDayCalendarDto: ObjectDayCalendarDto): Promise<TypeDayCalendarDto | null> => {
    const day = await this.dayCalendarRepository.insert(createDayCalendarDto);
    return await this.dayCalendarRepository.findOne({
      where: { id: day.identifiers[0].id ?? '' },
      select: {
        id: true,
        date: true,
        recipeLunch: {
          id: true,
          nom: true,
        },
        recipeEvening: {
          id: true,
          nom: true,
        },
      },
    })
  };

  findOneByDate = async (date: Date): Promise<TypeDayCalendarDto | null> => {
    return await this.dayCalendarRepository.findOne({
      where: { date },
      select: {
        id: true,
        date: true,
        recipeLunch: {
          id: true,
          nom: true,
        },
        recipeEvening: {
          id: true,
          nom: true,
        },
      }
    });
  };

  findAllByDate = async (dates: { startDate: Date, endDate: Date }): Promise<TypeDayCalendarDto[]> => {
    return await this.dayCalendarRepository.find({
      where: {
        date: Between(dates.startDate, dates.endDate),
      },
      select: {
        id: true,
        date: true,
        recipeLunch: {
          id: true,
          nom: true,
        },
        recipeEvening: {
          id: true,
          nom: true,
        },
      }
    });
  };

  update = async (
    id: string,
    updateDayCalendarDto: ObjectDayCalendarDto,
  ): Promise<TypeDayCalendarDto | null> => {
    await this.dayCalendarRepository.update(id, updateDayCalendarDto);
    return await this.dayCalendarRepository.findOne({
      where: { id },
      select: {
        id: true,
        date: true,
        recipeLunch: {
          id: true,
          nom: true,
        },
        recipeEvening: {
          id: true,
          nom: true,
        },
      },
    })
  };
}
