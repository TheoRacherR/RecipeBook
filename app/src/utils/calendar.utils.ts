import { MonthEnum } from "@enums/Calendar.enum";
import type { DayInterface } from "@models/Canlendar.model";

export const weekList = [
  'Lundi',
  'Mardi',
  'Mercredi',
  'Jeudi',
  'Vendredi',
  'Samedi',
  'Dimanche',
]

export const getCalendarDays = (dateToCalculate: Date) => {
  const nbDays = knowNbDays(dateToCalculate, 0);
  const nbDaysPreviousMonth = knowNbDays(dateToCalculate, -1);
  
  const daysList: DayInterface[] = [];


  for (let index = (nbDaysPreviousMonth) - getDaysFrom(dateToCalculate, nbDaysPreviousMonth, -1); index < nbDaysPreviousMonth; index++) {
    const date = new Date((convertNumberToString(addMonth(dateToCalculate, -1).getMonth()+1)) + '/' + convertNumberToString(index+1) + '/' + dateToCalculate.getFullYear());
    daysList.push({
      date: date,
      recipes: [],
      selected: date.toLocaleDateString() == new Date().toLocaleDateString(),
      transparent: true
    })
  }

  for (let index = 0; index < nbDays; index++) {
    const date = new Date((dateToCalculate.getMonth()+1) + '/' + convertNumberToString(index+1) + '/' + dateToCalculate.getFullYear());
    daysList.push({
      date: date,
      recipes: [],
      selected: date.toLocaleDateString() == new Date().toLocaleDateString(),
      transparent: false
    })
  }

  for (let index = 0; index < 7 - getDaysFrom(dateToCalculate, nbDays) && getDaysFrom(dateToCalculate, nbDays) > 0; index++) {
    const date = new Date(convertNumberToString(addMonth(dateToCalculate, 1).getMonth()+1) + '/' + convertNumberToString(index+1) + '/' + dateToCalculate.getFullYear());
    daysList.push({
      date: date,
      recipes: [],
      selected: date.toLocaleDateString() == new Date().toLocaleDateString(),
      transparent: true
    })
  }
  return (daysList);
}

const knowNbDays = (dateFrom: Date, monthMoreOrLess: number): number => {
  const month = addMonth(dateFrom, monthMoreOrLess).getMonth();
  if(month === 1) {
    return leapYear(dateFrom, monthMoreOrLess) ? 29 : 28;
  } else if ([MonthEnum.JANUARY, MonthEnum.MARCH, MonthEnum.MAY, MonthEnum.JULY, MonthEnum.AUGUST, MonthEnum.OCTOBER, MonthEnum.DECEMBER].includes(month)) {
    return 31;
  } else {
    return 30;
  }
}

const leapYear = (dateFrom: Date, monthMoreOrLess: number) => {
  const year = addMonth(dateFrom, monthMoreOrLess).getFullYear();
  return ((year % 4 == 0) && (year % 100 != 0)) || (year % 400 == 0);
}

const getDaysFrom = (date: Date, fromDay: number, fromMonth?: number) => {
  const day = convertNumberToString(fromDay);
  const month = date.getMonth() + 1 + (fromMonth ?? 0);
  const monthFormated = convertNumberToString(month === 0 ? 12 : month);
  const fullDate = monthFormated + '/' + day + '/' + (date.getFullYear() + (month === 0 ? -1 : Math.trunc((month-1)/12)));
  return  new Date(fullDate).getDay();
}

export const addMonth = (dateFrom: Date, nbMonthGap: number) => {
  const nbMonth = dateFrom.getMonth()+nbMonthGap+1;
  const date = convertNumberToString(nbMonth%12 === 0 ? 12 : nbMonth%12) + '/01/' + (dateFrom.getFullYear() + (nbMonth === 0 ? -1 : Math.trunc((nbMonth-1)/12))); // todo 
  return new Date(date);
}

export const convertNumberToString = (num: number) => {
  return num < 10 && num > 0 ? '0' + num.toString() : num.toString()
}
