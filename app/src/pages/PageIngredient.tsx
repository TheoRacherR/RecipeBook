import { Button } from "@components/Button";
import { Input } from "@components/Input";
import { TitlePage } from "@components/TitlePage";
import { ButtonTypeEnum } from "@enums/Button.enum";
import { UnityEnum } from "@enums/Unity.enum";
import { Header } from "@components/Global/Menu/Header";
import { Footer } from "@components/Global/Footer/Footer";
import { Table } from "@components/Table";
import { useDispatch, useSelector } from "@config/store/store";
import { selectCategoryListeCategories } from "@config/store/slice/catgeory/categorySelectors";
import { useEffect } from "react";
import { recupererListeCategoriesThunk } from "@config/store/slice/catgeory/catgeoryThunks";
import { TypeCategoryEnum } from "@config/enums/TypeCategory.enum";

export const PageIngredient = () => {
  const dispatch = useDispatch();
  const categoriesListe = useSelector(selectCategoryListeCategories) ?? [];

  useEffect(() => {
    dispatch(recupererListeCategoriesThunk());
  }, []);

  return (
    <>
      <Header />
      <main
        id="ingredients"
        className="border-t border-(--border) bg-(--card)/60 min-h-screen"
      >
        <div className="max-w-6xl mx-auto px-6 py-16">
          <TitlePage title="Gérer les ingrédients" label="Le garde-manger" />

          {/* <!-- Formulaire d'ajout rapide --> */}
          <form
            id="add-ingredient-form"
            className="flex flex-col md:flex-row gap-3 md:items-end bg-(--card) border border-(--border) rounded-[28px] p-5"
          >
            <div className="flex-1">
              <Input
                label="Nom"
                nativeOptions={{
                  type: "text",
                  placeholder: "Ex. Farine T55",
                }}
              />
            </div>
            <div className="w-full md:w-40">
              <label className="block text-xs font-medium text-(--ink)/50 mb-1">
                Catégorie
              </label>
              <select
                id="new-ing-category"
                className="w-full bg-(--bg)/50 border border-(--border) rounded-full px-4 py-2 text-sm focus:border-(--accent)"
              >
                {categoriesListe
                  .filter(
                    (categorie) =>
                      categorie.type === TypeCategoryEnum.INGREDIENT,
                  )
                  .map((categorie) => (
                    <option>{categorie.nom}</option>
                  ))}
              </select>
            </div>
            <div className="w-full md:w-32">
              <label className="block text-xs font-medium text-(--ink)/50 mb-1">
                Unité
              </label>
              <select className="bg-(--bg)/50 border border-(--border) rounded-full px-3 py-2 text-sm focus:border-(--accent)">
                {Object.values(UnityEnum).map((item) => (
                  <option value={item}>{item}</option>
                ))}
              </select>
            </div>
            <Button type={ButtonTypeEnum.SECONDARY}>Ajouter</Button>
          </form>
        </div>

        <section id="recettes" className="max-w-6xl mx-auto px-6 pb-6">
          <Input
            nativeOptions={{
              placeholder: "Rechercher un ingrédient…",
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
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-20">
          <Table
            headTable={["Nom", "Catégorie", "Unité"]}
            ingredientList={[
              { title: "Farine", category: "Épicerie", unity: "g" },
              { title: "Farine", category: "Épicerie", unity: "g" },
            ]}
            itemDeletable
          />
        </section>
      </main>
      <Footer />
    </>
  );
};
