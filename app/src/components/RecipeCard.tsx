interface RecipeCardProps {
  title: string;
  recipeType: string;
  duration: number;
  description: string;
  nbPerson: number;
  level: string;
}

export const RecipeCard = ({ title, recipeType, duration, description, nbPerson, level }: RecipeCardProps) => {
  return (
    <article className="recipe-(--card) relative bg-(--card) border border-(--border) rounded-[28px] pt-8 pb-5 px-6 hover:shadow-[0_10px_28px_-10px_rgba(27,92,72,0.25)] hover:-translate-y-0.5 transition-all">
      {/* <span className="shadow-[0_0_0_3px_#FFFFFF,0_0_0_4px_#E1D9E6] absolute top-5 left-6 w-2.5 h-2.5 rounded-full bg-(--bg)"></span> */}
      <div className="flex justify-between">
        <p className="text-[11px] uppercase tracking-wider text-(--accent) font-semibold mb-1">{recipeType} · {duration} min</p>
        <div className="shadow-[0_2px_6px_rgba(253,150,83,0.35)] w-3 h-3 rounded-full bg-(--accent)"></div>
      </div>
      <h3 className="font-(family-name:--serif) text-xl font-medium leading-snug mb-2">{title}</h3>
      <p className="text-sm text-(--ink)/60 mb-4">{description}</p>
      <div className="flex items-center justify-between text-xs text-(--ink)/30 border-t-[1.5px_dashed_#1B5C48] pt-3">
        <span>{nbPerson} personnes</span>
        <span>{level}</span>
      </div>
    </article>
  )
}
