import { Injectable } from '@nestjs/common';
import { ObjectDayCalendarDto } from '@day-calendar/dto/object-day-calendar.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { DayCalendar } from '@day-calendar/entities/day-calendar.entity';
import { Between, Repository } from 'typeorm';
import { TypeDayCalendarDto } from '@day-calendar/dto/type-day-calendar.dto';
import { RecipeService } from '@recipe/recipe.service';

@Injectable()
export class DayCalendarService {
  constructor(
    @InjectRepository(DayCalendar)
    private dayCalendarRepository: Repository<DayCalendar>,
    private recipeService: RecipeService,
  ) {}

  create = async (createDayCalendarDto: ObjectDayCalendarDto): Promise<TypeDayCalendarDto | null> => {
    const recipeLunchFound = await this.recipeService.findOneById(createDayCalendarDto.recipeLunchId);
    const recipeEveningFound = await this.recipeService.findOneById(createDayCalendarDto.recipeEveningId);

    return await this.dayCalendarRepository.save({
      date: createDayCalendarDto.date,
      recipeLunch: recipeLunchFound ?? undefined,
      recipeEvening: recipeEveningFound ?? undefined,
    });
  };

  findOneByDate = async (date: number): Promise<TypeDayCalendarDto | null> => {
    console.log(new Date(Number(date)));

    return await this.dayCalendarRepository.findOne({
      where: { date: new Date(Number(date)) },
    });
  };

  findAllByDate = async (dates: { startDate: number, endDate: number }): Promise<TypeDayCalendarDto[]> => {
    return await this.dayCalendarRepository.find({
      where: {
        date: Between(new Date(Number(dates.startDate)), new Date(Number(dates.endDate))),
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
    const recipeLunchFound = await this.recipeService.findOneById(updateDayCalendarDto.recipeLunchId);
    const recipeEveningFound = await this.recipeService.findOneById(updateDayCalendarDto.recipeEveningId);

    return await this.dayCalendarRepository.save({
      id: id,
      recipeLunch: recipeLunchFound ?? undefined,
      recipeEvening: recipeEveningFound ?? undefined,
    });
  };
}
