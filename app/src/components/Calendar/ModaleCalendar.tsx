import { useState } from "react";
import { SectionModale } from "@components/Calendar/SectionModale";
import type { ReponseDayCalendar } from "@config/models/DayCalendar.model";

interface ModaleCalendarProps {
  date: Date;
  dayDetails: ReponseDayCalendar | undefined;
}

export const ModaleCalendar = ({ date, dayDetails }: ModaleCalendarProps) => {
  const [selectionRecipe, setSelectionRecipe] = useState({
    lunch: false,
    evening: false,
  });

  return (
    <div className="flex flex-col gap-10 p-8 pt-0 max-h-187.5 overflow-y-auto">
      <SectionModale
        title="Midi"
        date={date}
        open={selectionRecipe.lunch}
        onOpen={() => setSelectionRecipe({ lunch: true, evening: false })}
        onClose={() => setSelectionRecipe({ lunch: false, evening: false })}
        lunchRecipe={true}
        detail={dayDetails?.recipeLunch}
      />
      <div className="separator"></div>
      <SectionModale
        title="Soir"
        date={date}
        open={selectionRecipe.evening}
        onOpen={() => setSelectionRecipe({ evening: true, lunch: false })}
        onClose={() => setSelectionRecipe({ lunch: false, evening: false })}
        lunchRecipe={false}
        detail={dayDetails?.recipeEvening}
      />
    </div>
  );
};
