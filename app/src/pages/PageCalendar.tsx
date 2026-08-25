import { useEffect, useState } from "react";
import { Button } from "@components/Button";
import { CardRecipeCalendar } from "@components/Calendar/CardRecipeCalendar";
import { DayCell } from "@components/Calendar/DayCell";
import { TitlePage } from "@components/TitlePage";
import { ButtonShapeEnum, ButtonTypeEnum } from "@enums/Button.enum";
import type { DayInterface } from "@models/Canlendar.model";
import { addMonth, getCalendarDays, weekList } from "@utils/calendar.utils";
import { capitalize } from "@utils/global.utils";
import { Header } from "@components/Global/Menu/Header";
import { Footer } from "@components/Global/Footer/Footer";
import { Modale } from "@components/Modale";
import { ModaleCalendar } from "@components/Calendar/ModaleCalendar";

export const PageCalendar = () => {
  const [dateSelected, setDateSelected] = useState<Date>(new Date());
  const [cells, setCells] = useState<DayInterface[]>(
    getCalendarDays(new Date()),
  );

  const [cellSelected, setCellSelected] = useState<Date | null>(null);

  const changeCells = (currentDate: Date, monthGap: number) => {
    setDateSelected(addMonth(currentDate, monthGap));
    setCells(getCalendarDays(addMonth(currentDate, monthGap)));
  };

  useEffect(() => {
    document.getElementsByTagName("body")[0].style.overflow = "hidden";
  }, []);

  return (
    <>
      <Header />
      <main
        id="nouvelle-recette"
        className="border-t border-(--border) bg-(--card)/60 min-h-screen"
      >
        <div className="mx-auto px-6 py-16">
          <TitlePage
            title="Calendrier"
            label="Le planning"
            className="max-w-6xl mx-auto"
          />
          <section className="max-w-6xl mx-auto px-6 pb-20 mt-8">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Button
                  type={ButtonTypeEnum.NORMAL_SEMI}
                  shape={ButtonShapeEnum.SQUARE}
                  className="size-8!"
                  onClick={() => changeCells(dateSelected, -1)}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1B5C48"
                    stroke-width="2"
                  >
                    <path d="m15 18-6-6 6-6" />
                  </svg>
                </Button>
                <h2 className="font-serif text-2xl font-medium w-60 text-center">
                  {capitalize(
                    dateSelected.toLocaleDateString("fr", {
                      month: "long",
                      year: "numeric",
                    }),
                  )}
                </h2>
                <Button
                  type={ButtonTypeEnum.NORMAL_SEMI}
                  shape={ButtonShapeEnum.SQUARE}
                  className="size-8!"
                  onClick={() => changeCells(dateSelected, 1)}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#1B5C48"
                    stroke-width="2"
                  >
                    <path d="m9 18 6-6-6-6" />
                  </svg>
                </Button>
              </div>
              <Button
                type={
                  dateSelected.getMonth() === new Date().getMonth() &&
                  dateSelected.getFullYear() === new Date().getFullYear()
                    ? ButtonTypeEnum.SECONDARY
                    : ButtonTypeEnum.NORMAL_SEMI
                }
                onClick={() => changeCells(new Date(), 0)}
              >
                Aujourd'hui
              </Button>
            </div>

            <div className="grid grid-cols-7 gap-2 mb-2 text-center">
              {weekList.map((item, index) => (
                <span
                  className="text-[11px] uppercase tracking-wide text-(--ink)/40 font-semibold py-1"
                  key={`week_calendar_${index}`}
                >
                  {item.substring(0, 3)}
                </span>
              ))}
            </div>

            <div className="grid grid-cols-7 gap-2">
              {cells.map((item, index) => (
                <DayCell
                  key={`cell_calendar_${index}`}
                  number={item.date.getDate()}
                  selected={item.selected}
                  transparent={item.transparent}
                  onClick={() => setCellSelected(item.date)}
                >
                  <>
                    {item.recipes &&
                      item.recipes.map((itemRecipe, indexRecipe) => (
                        <CardRecipeCalendar
                          link={"#"}
                          key={`recipe_calendar_${indexRecipe}`}
                          selected={item.selected}
                          transparent={item.transparent}
                        >
                          {itemRecipe.title}
                        </CardRecipeCalendar>
                      ))}
                  </>
                </DayCell>
              ))}
            </div>
          </section>
        </div>
      </main>

      {cellSelected && (
        <Modale
          title={`Repas du ${cellSelected.toLocaleDateString("fr", { day: "numeric" })} ${cellSelected.toLocaleDateString("fr", { month: "long" })} ${cellSelected.toLocaleDateString("fr", { year: "numeric" })}`}
          onClose={() => setCellSelected(null)}
        >
          <ModaleCalendar date={cellSelected} />
        </Modale>
      )}

      <Footer />
    </>
  );
};
