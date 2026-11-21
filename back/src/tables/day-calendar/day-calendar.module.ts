import { Module } from '@nestjs/common';
import { DayCalendarService } from '@day-calendar/day-calendar.service';
import { DayCalendarController } from '@day-calendar/day-calendar.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DayCalendar } from '@day-calendar/entities/day-calendar.entity';
import { RecipeModule } from '@recipe/recipe.module';

@Module({
  imports: [TypeOrmModule.forFeature([DayCalendar]), RecipeModule],
  controllers: [DayCalendarController],
  providers: [DayCalendarService],
  exports: [DayCalendarService],
})
export class DayCalendarModule {}
