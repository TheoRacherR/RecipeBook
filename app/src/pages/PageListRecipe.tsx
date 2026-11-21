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
import { ButtonPagination } from "@components/ButtonPagination";
import type { ListeRecipe } from "@config/models/Recipe.model";

export const PageListRecipe = () => {
  const dispatch = useDispatch();
  const categoriesListe = useSelector(selectCategoryListeCategories) ?? [];
  const recetteListe = useSelector(selectRecipeListeRecettesParTexte);

  const [texteRecherche, setTexteRecherche] = useState<string>("");
  const [categoryRecherche, setCategoryRecherche] = useState<string[]>([]);

  const rechercherListesRecettes = (params?: ListeRecipe) => {
    dispatch(
      recupererRecettesParTexteThunk({
        texte: texteRecherche ?? "",
        params: params ?? { category: categoryRecherche, page: 1, size: 12 },
      }),
    );
  };
  const rechercherListesCategories = () => {
    dispatch(recupererListeCategoriesThunk());
  };

  useEffect(() => {
    rechercherListesRecettes();
    rechercherListesCategories();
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

        <section className="max-w-6xl mx-auto px-6 pb-20">
          <nav id="pagination" className="flex items-center justify-center gap-2 flex-wrap" aria-label="Pagination">
            {recetteListe && recetteListe.data.length >= 1 && (
              <>
                {recetteListe.params.page === 1 ? (
                  <ButtonPagination
                    className={'opacity-30 cursor-not-allowed'}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B5C48" stroke-width="2">
                      <path d="m15 18-6-6 6-6"/>
                    </svg>
                  </ButtonPagination>
                ) : (
                  <ButtonPagination
                    className={'hover:bg-accent/10 hover:border-accent'}
                    onClick={() => rechercherListesRecettes({ category: categoryRecherche, page: recetteListe.params.page - 1, size: recetteListe.params.size })}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B5C48" stroke-width="2">
                      <path d="m15 18-6-6 6-6"/>
                    </svg>
                  </ButtonPagination>
                )}

                {Array(Math.ceil(recetteListe.params.totalLength / recetteListe.params.size)).fill('filled').map((_, index) => (
                  <ButtonPagination
                    className={recetteListe.params.page === (index + 1) ? 'bg-[--accent] text-white' : 'hover:bg-[--accent]/10 hover:border-[--accent]'}
                    onClick={() => recetteListe.params.page === index + 1 ? {} : rechercherListesRecettes({ category: categoryRecherche, page: index+1, size: recetteListe.params.size })}
                  >
                    {(index + 1).toString()}
                  </ButtonPagination>
                ))}

                {Math.ceil(recetteListe.params.totalLength / recetteListe.params.size) === recetteListe.params.page ? (
                  <ButtonPagination
                    className={'opacity-30 cursor-not-allowed'}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B5C48" stroke-width="2">
                      <path d="m9 18 6-6-6-6"/>
                    </svg>
                  </ButtonPagination>
                ) : (
                  <ButtonPagination
                    className={'hover:bg-accent/10 hover:border-accent'}
                    onClick={() => rechercherListesRecettes({ category: categoryRecherche, page: recetteListe.params.page + 1, size: recetteListe.params.size })}
                  >
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1B5C48" stroke-width="2">
                      <path d="m9 18 6-6-6-6"/>
                    </svg>
                  </ButtonPagination>
                )}
              </>
            )}
          </nav>
        </section>
      </main>
      <Footer />
    </>
  );
};
