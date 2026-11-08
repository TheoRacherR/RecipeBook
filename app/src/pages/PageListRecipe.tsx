import { TitlePage } from "@components/TitlePage";
import { Header } from "@components/Global/Menu/Header";
import { Footer } from "@components/Global/Footer/Footer";
import { RecipeCard } from "@components/Recipe/RecipeCard";
import { Input } from "@components/Input";
import { useDispatch, useSelector } from "@config/store/store";
import { selectRecipeListeRecettesParTexte } from "@config/store/slice/recipe/recipeSelectors";
import { recupererRecettesParTexteThunk } from "@config/store/slice/recipe/recipeThunks";
import { useEffect, useState } from "react";
import { selectCategoryListeCategories } from "@config/store/slice/catgeory/categorySelectors";
import { recupererListeCategoriesThunk } from "@config/store/slice/catgeory/catgeoryThunks";

export const PageListRecipe = () => {
  const dispatch = useDispatch();
  const categoriesListe = useSelector(selectCategoryListeCategories) ?? [];
  const recetteListe = useSelector(selectRecipeListeRecettesParTexte);

  const [texteRecherche, setTexteRecherche] = useState<string>("");
  const [categoryRecherche, setCategoryRecherche] = useState<string[]>([]);

  const rechercherListesRecettes = () => {
    dispatch(
      recupererRecettesParTexteThunk({
        texte: texteRecherche ?? "",
        params: { category: categoryRecherche, page: 1, size: 10 },
      }),
    );
  };
  const rechercherListesCategories = () => {
    dispatch(recupererListeCategoriesThunk());
  };

  useEffect(() => {
    rechercherListesRecettes();
    rechercherListesCategories(); //TODO
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      rechercherListesRecettes();
    }, 1000);
    return () => clearTimeout(timer);
  }, [texteRecherche, categoryRecherche]);

  return (
    <>
      <Header />
      <main>
        <section id="recettes" className="max-w-6xl mx-auto px-6 pt-14 pb-6">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <TitlePage title="Vos recettes" label="Le classeur" />
            <Input
              nativeOptions={{
                placeholder: "Rechercher une recette…",
                value: texteRecherche,
                onChange: (e) => setTexteRecherche(e.target.value),
              }}
              icon={
                <svg
                  className="absolute left-4 top-[68%] -translate-y-1/2"
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#1B5C48"
                  strokeWidth="2"
                  opacity="0.5"
                >
                  <circle cx="11" cy="11" r="7" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
              }
            />
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              className="filter-tag text-xs font-medium px-4 py-2 rounded-full bg-(--ink) text-(--bg)"
              data-tag="tous"
              onClick={() => setCategoryRecherche([])}
            >
              Tous
            </button>
            {categoriesListe.map((item, index) => (
              <button
                key={`category_${index}`}
                className={`filter-tag text-xs font-medium px-4 py-2 rounded-full border border-(--ink)/20 ${categoryRecherche.includes(item.id) && " border-2 border-(--accent)!"} hover:border-2 hover:border-(--accent)!`}
                onClick={() =>
                  setCategoryRecherche(
                    categoryRecherche.includes(item.id)
                      ? categoryRecherche.filter((cat) => cat !== item.id)
                      : [...categoryRecherche, item.id],
                  )
                }
              >
                {item.nom}
              </button>
            ))}
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-20">
          <div
            id="recipe-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {recetteListe?.data.map((recette) => (
              <RecipeCard
                title={recette.nom}
                duration={recette.preparationTime}
                description={recette.description}
                nbPerson={recette.numberPeople}
                level={recette.difficulty}
              />
            ))}
          </div>
          <p
            id="empty-state"
            className="hidden text-center text-(--ink)/50 text-sm py-16"
          >
            Aucune recette ne correspond à votre recherche.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
};
