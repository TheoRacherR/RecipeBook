import { RecipeCard } from "@components/Recipe/RecipeCard";
import { TitlePage } from "@components/TitlePage";
import { Header } from "@components/Global/Menu/Header";
import { Footer } from "@components/Global/Footer/Footer";

export const PageHome = () => {
  return (
    <>
      <Header />
      <section id="recettes" className="max-w-6xl mx-auto px-6 pt-14 pb-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <TitlePage title="Vos recettes" label="Le classeur" />
          <div className="relative w-full my-auto md:w-72">
            <svg
              className="absolute left-4 top-[68%] -translate-y-1/2"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="#1B5C48"
              stroke-width="2"
              opacity="0.5"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              id="search-input"
              type="text"
              placeholder="Rechercher une recette…"
              className="w-full bg-(--card) border border-(--border) rounded-full pl-10 pr-4 py-2.5 text-sm placeholder:text-(--ink)/40 focus:border-(--accent) transition-colors"
            />
          </div>
        </div>

        {/* <!-- Filtres par tag --> */}
        <div className="flex flex-wrap gap-2">
          <button
            className="filter-tag text-xs font-medium px-4 py-2 rounded-full bg-(--ink) text-(--bg)"
            data-tag="tous"
          >
            Tous
          </button>
          <button
            className="filter-tag text-xs font-medium px-4 py-2 rounded-full border border-(--ink)/20 hover:bg-(--accent)/10"
            data-tag="entree"
          >
            Entrée
          </button>
          <button
            className="filter-tag text-xs font-medium px-4 py-2 rounded-full border border-(--ink)/20 hover:bg-(--accent)/10"
            data-tag="plat"
          >
            Plat
          </button>
          <button
            className="filter-tag text-xs font-medium px-4 py-2 rounded-full border border-(--ink)/20 hover:bg-(--accent)/10"
            data-tag="dessert"
          >
            Dessert
          </button>
          <button
            className="filter-tag text-xs font-medium px-4 py-2 rounded-full border border-(--ink)/20 hover:bg-(--accent)/10"
            data-tag="vegetarien"
          >
            Végétarien
          </button>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 pb-20">
        <div
          id="recipe-grid"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <RecipeCard
            title="Tarte au citron meringuée"
            duration={45}
            description="Une meringue légère sur un fond acidulé, croustillant garanti."
            recipeType="Dessert"
            nbPerson={6}
            level="Facile"
          />

          <RecipeCard
            title="Risotto aux champignons"
            duration={35}
            description="Crémeux, parfumé aux cèpes, à remuer avec patience."
            recipeType="Plat"
            nbPerson={4}
            level="Moyen"
          />

          <RecipeCard
            title="Buddha bowl printanier"
            duration={20}
            description="Légumes croquants, houmous maison et graines torréfiées."
            recipeType="Végétarien"
            nbPerson={2}
            level="Facile"
          />
        </div>
        <p
          id="empty-state"
          className="hidden text-center text-(--ink)/50 text-sm py-16"
        >
          Aucune recette ne correspond à votre recherche.
        </p>
      </section>
      <Footer />
    </>
  );
};
