import { routeUtils } from "@utils/global.utils"
import { path } from "@utils/path"
import { Link, useLocation } from "react-router"

export const Header = () => {
  const location = useLocation();
  return (
    <header className="sticky top-0 z-30 border-b border-(--border) bg-(--bg)/90 backdrop-blur text-(--ink) font-(--sans) antialiased">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link to={path.home} className="flex items-center gap-2 font-(family-name:--serif) text-xl font-semibold tracking-tight">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#1B5C48" stroke-width="1.6"><path d="M12 3c-3 2-3 5-3 5s3 1 5-1 3-5 3-5-3 0-5 1z"/><path d="M12 21c-3-6 0-10 3-13"/></svg>
          Recipe Book
        </Link>
        <nav className="hidden md:flex items-center gap-2 text-sm font-medium">
          {routeUtils.map((item, index) => (
            <Link to={item.mainRoute} key={`menu_item_${index}`} className={`rounded-full px-3 py-1.5 hover:text-(--accent) hover:bg-(--ink)/30 transition-colors ${(item.mainRoute === location.pathname || item.relatedRoute.includes(location.pathname)) && 'text-(--accent) bg-(--ink)/30'}`}>{item.label}</Link>
          ))}
        </nav>
        <Link to={path.newRecipe} className="text-sm font-semibold bg-(--ink) text-(--bg)! px-5 py-2.5 rounded-full hover:bg-(--accent) transition-colors">
          + Ajouter une recette
        </Link>
      </div>
    </header>
  )
}
