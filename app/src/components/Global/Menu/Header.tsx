import { path } from "@utils/path"

export const Header = () => {
  return (
    <header className="sticky top-0 z-30 border-b border-(--border) bg-(--bg)/90 backdrop-blur text-(--ink) font-(--sans) antialiased">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <a href='/' className="flex items-center gap-2 font-(family-name:--serif) text-xl font-semibold tracking-tight">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B5C48" stroke-width="1.6"><path d="M12 3c-3 2-3 5-3 5s3 1 5-1 3-5 3-5-3 0-5 1z"/><path d="M12 21c-3-6 0-10 3-13"/></svg>
          Carnet
        </a>
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium">
          <a href={path.listRecipe} className="hover:text-(--accent) transition-colors">Recettes</a>
          <a href={path.listIngredient} className="hover:text-(--accent) transition-colors">Ingrédients</a>
          <a href={path.calendar} className="hover:text-(--accent) transition-colors">Calendrier</a>
        </nav>
        <a href={path.newRecipe} className="text-sm font-semibold bg-(--ink) text-(--bg)! px-5 py-2.5 rounded-full hover:bg-(--accent) transition-colors">
          + Ajouter une recette
        </a>
      </div>
    </header>
  )
}
