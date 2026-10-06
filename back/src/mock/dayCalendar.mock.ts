import { ReturnMessageType } from "@models/Global.model";

export const outputCreationDayCalendarMessage: ReturnMessageType = {
  message: 'DayCalendar créé',
};

export const outputUpdateDayCalendar = ( id: string ): ReturnMessageType => {
  return {
    message: `DayCalendar n°${id} modifié`,
  };
};
