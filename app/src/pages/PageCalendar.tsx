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
import { useDispatch, useSelector } from "@config/store/store";
import { recupererDesJoursEntreDatesThunk, recupererDetaisJourThunk } from "@config/store/slice/dayCalendar/dayCalendarThunks";
import { selectDayCalendarListeJoursEntreDates, selectDayCalendarJourUnique } from "@config/store/slice/dayCalendar/dayCalendarSelectors";

export const PageCalendar = () => {
  const dispatch = useDispatch();
  const [dateSelected, setDateSelected] = useState<Date>(new Date());
  const [cells, setCells] = useState<DayInterface[]>(
    getCalendarDays(new Date()),
  );

  const [cellSelected, setCellSelected] = useState<Date | null>(null);

  const dayDetails = useSelector(selectDayCalendarJourUnique);
  const dayMoisDetails = useSelector(selectDayCalendarListeJoursEntreDates);

  const changeCells = (currentDate: Date, monthGap: number) => {
    setDateSelected(addMonth(currentDate, monthGap));
    setCells(getCalendarDays(addMonth(currentDate, monthGap)));
    dispatch(recupererDesJoursEntreDatesThunk({ startDate: getCalendarDays(addMonth(currentDate, monthGap))[0].date.getTime(), endDate: getCalendarDays(addMonth(currentDate, monthGap))[getCalendarDays(addMonth(currentDate, monthGap)).length-1].date.getTime()}))
  };

  useEffect(() => {
    document.getElementsByTagName("body")[0].style.overflow = "hidden";
    dispatch(recupererDesJoursEntreDatesThunk({ startDate: cells[0].date.getTime(), endDate: cells[cells.length-1].date.getTime()}))
  }, []);

  useEffect(() => {
    document.getElementsByTagName("body")[0].style.overflow = "hidden";
    dispatch(recupererDesJoursEntreDatesThunk({ startDate: cells[0].date.getTime(), endDate: cells[cells.length-1].date.getTime()}))
  }, [cellSelected]);

  const getDayCalendar = async (date: Date) => {
    await dispatch(recupererDetaisJourThunk(date.getTime()))
  }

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
                    strokeWidth="2"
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
                    strokeWidth="2"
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
                  onClick={() => {
                    console.log(new Date(item.date).getTime());
                    setCellSelected(item.date);
                    getDayCalendar(item.date);
                  }}
                >
                  <>
                    {!!dayMoisDetails && dayMoisDetails.filter((day) => new Date(day.date).toLocaleDateString() === item.date.toLocaleDateString()).map((day) => (
                      <>
                      {!!day.recipeLunch && (
                        <CardRecipeCalendar
                            link={"#"}
                            key={`recipe_calendar_lunch_${item.date}`}
                            selected={item.selected}
                            transparent={item.transparent}
                          >
                            {`${day.recipeLunch.nom ?? ''}`}
                          </CardRecipeCalendar>
                      )}
                      {!!day.recipeEvening && (
                        <CardRecipeCalendar
                            link={"#"}
                            key={`recipe_calendar_evening_${item.date}`}
                            selected={item.selected}
                            transparent={item.transparent}
                          >
                            {`${day.recipeEvening.nom ?? ''}`}
                          </CardRecipeCalendar>
                      )}
                      </>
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
          <ModaleCalendar date={cellSelected} dayDetails={dayDetails} />
        </Modale>
      )}

      <Footer />
    </>
  );
};
