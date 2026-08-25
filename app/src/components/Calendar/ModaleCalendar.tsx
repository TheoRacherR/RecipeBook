import { useState } from "react";
import { SectionModale } from "@components/Calendar/SectionModale";

interface ModaleCalendarProps {
  date: Date;
}

export const ModaleCalendar = ({ date }: ModaleCalendarProps) => {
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
      />
      <div className="separator"></div>
      <SectionModale
        title="Soir"
        date={date}
        open={selectionRecipe.evening}
        onOpen={() => setSelectionRecipe({ evening: true, lunch: false })}
      />
    </div>
  );
};
