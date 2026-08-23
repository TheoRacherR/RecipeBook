import { useState } from "react";
import { Button } from "@components/Button";
import { CardRecipe } from "@components/Calendar/CardRecipe";
import { DayCell } from "@components/Calendar/DayCell";
import { TitlePage } from "@components/TitlePage";
import { ButtonShapeEnum, ButtonTypeEnum } from "@enums/Button.enum";
import type { DayInterface } from "@models/Canlendar.model";
import { addMonth, getCalendarDays } from "@utils/calendar.utils";
import { capitalize } from "@utils/global.utils";


export const PageCalendar = () => {

  const [dateSelected, setDateSelected] = useState<Date>(new Date());
  const [cells, setCells] = useState<DayInterface[]>(getCalendarDays(new Date()));

  const changeCells = (currentDate: Date, monthGap: number) => {
    setDateSelected(addMonth(currentDate, monthGap))
    setCells(getCalendarDays(addMonth(currentDate, monthGap)))
  }

  return (
    <section
      id="nouvelle-recette"
      className="border-t border-(--border) bg-(--card)/60 min-h-screen"
    >
      <div className="mx-auto px-6 py-16">
        <TitlePage title="Calendrier" label="Le planning" className="max-w-6xl mx-auto"/>
        <section className="max-w-6xl mx-auto px-6 pb-20 mt-8">

          {/* <!-- Barre de navigation du mois --> */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Button
                type={ButtonTypeEnum.NORMAL_SEMI}
                shape={ButtonShapeEnum.SQUARE}
                className="size-8!"
                onClick={() => changeCells(dateSelected, -1)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B5C48" stroke-width="2"><path d="m15 18-6-6 6-6"/></svg>
              </Button>
              <h2 className="font-serif text-2xl font-medium w-60 text-center">{capitalize(dateSelected.toLocaleDateString('fr', {month: 'long', year: 'numeric'}))}</h2>
              <Button
                type={ButtonTypeEnum.NORMAL_SEMI}
                shape={ButtonShapeEnum.SQUARE}
                className="size-8!"
                onClick={() => changeCells(dateSelected, 1)}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B5C48" stroke-width="2"><path d="m9 18 6-6-6-6"/></svg>
              </Button>
            </div>
            <Button
              type={dateSelected.getMonth() === new Date().getMonth() && dateSelected.getFullYear() === new Date().getFullYear() ? ButtonTypeEnum.SECONDARY : ButtonTypeEnum.NORMAL_SEMI}
              onClick={() => changeCells(new Date(), 0)}
            >
              Aujourd'hui
            </Button>
          </div>

          {/* <!-- En-têtes des jours --> */}
          <div className="grid grid-cols-7 gap-2 mb-2 text-center">
            <span className="text-[11px] uppercase tracking-wide text-(--ink)/40 font-semibold py-1">Lun</span>
            <span className="text-[11px] uppercase tracking-wide text-(--ink)/40 font-semibold py-1">Mar</span>
            <span className="text-[11px] uppercase tracking-wide text-(--ink)/40 font-semibold py-1">Mer</span>
            <span className="text-[11px] uppercase tracking-wide text-(--ink)/40 font-semibold py-1">Jeu</span>
            <span className="text-[11px] uppercase tracking-wide text-(--ink)/40 font-semibold py-1">Ven</span>
            <span className="text-[11px] uppercase tracking-wide text-(--ink)/40 font-semibold py-1">Sam</span>
            <span className="text-[11px] uppercase tracking-wide text-(--ink)/40 font-semibold py-1">Dim</span>
          </div>

          {/* <!-- Grille du mois --> */}
          <div className="grid grid-cols-7 gap-2">

            {/* <!-- Semaine 1 --> */}

            {cells.map((item, index) => (
              <DayCell key={`cell_calendar_${index}`} number={item.date.getDate()} selected={item.selected} transparent={item.transparent}>
                <>
                  {item.recipes && 
                    item.recipes.map((itemRecipe, indexRecipe) => (
                      <CardRecipe link={'#'} key={`recipe_calendar_${indexRecipe}`} selected={item.selected} transparent={item.transparent}>{itemRecipe.title}</CardRecipe>
                    ))
                  }
                </>
              </DayCell>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
};
