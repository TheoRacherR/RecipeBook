import { ReturnMessageTypeDto } from '@models/global.dto';

export const outputCreationDayCalendarMessage: ReturnMessageTypeDto = {
  message: 'DayCalendar créé',
};

export const outputUpdateDayCalendar = (id: string): ReturnMessageTypeDto => {
  return {
    message: `DayCalendar n°${id} modifié`,
  };
};
