import * as Yup from "yup";
import { Button } from "@components/Button";
import { Input } from "@components/Input";
import { TitlePage } from "@components/TitlePage";
import { ButtonTypeEnum } from "@enums/Button.enum";
import { Header } from "@components/Global/Menu/Header";
import { Footer } from "@components/Global/Footer/Footer";
import { Table } from "@components/Table";
import { useDispatch, useSelector } from "@config/store/store";
import { selectCategoryListeCategories } from "@config/store/slice/catgeory/categorySelectors";
import { useEffect, useState } from "react";
import { recupererListeCategoriesThunk } from "@config/store/slice/catgeory/catgeoryThunks";
import { TypeCategoryEnum } from "@config/enums/TypeCategory.enum";
import {
  ajouterUnIngredientThunk,
  rechercheUnIngredientParTexteThunk,
  supprimerUnIngredientThunk,
} from "@config/store/slice/ingredient/ingredientThunks";
import type { IngredientCreation } from "@config/models/Ingredient.model";
import type { CategoryType } from "@config/models/Category.model";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { selectIngredientListeIngredientParTexte } from "@config/store/slice/ingredient/ingredientSelectors";
import { IngredientItem } from "@components/Ingredient/IngredientItem";

export const PageIngredient = () => {
  const dispatch = useDispatch();
  const categoriesListe = useSelector(selectCategoryListeCategories) ?? [];
  const ingredientListe =
    useSelector(selectIngredientListeIngredientParTexte) ?? [];

  const [inputRecherche, setInputRecherche] = useState<string>("");

  useEffect(() => {
    dispatch(recupererListeCategoriesThunk());
    getIngredients();
  }, []);

  const schema: Yup.ObjectSchema<IngredientCreation> = Yup.object({
    nom: Yup.string().required(),
    category: Yup.mixed<CategoryType>().optional(),
  });

  const { watch, handleSubmit, register, reset } = useForm<IngredientCreation>({
    resolver: yupResolver(schema),
    defaultValues: {
      nom: "",
      category: undefined,
    },
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      getIngredients();
    }, 1000);
    return () => clearTimeout(timer);
  }, [inputRecherche]);

  const getIngredients = async () => {
    await dispatch(rechercheUnIngredientParTexteThunk(inputRecherche));
  };

  const handleSubmitIngredient = async (data: IngredientCreation) => {
    try {
      const categoryFound = categoriesListe.find(
        (category) => category.id === data.category?.toString(),
      );
      await dispatch(
        ajouterUnIngredientThunk({
          ...data,
          category: categoryFound,
        }),
      ).unwrap();
      reset();
      getIngredients();
    } catch (error) {
      console.log(error);
    }
  };

  const formCorrectToSubmit = (): boolean => {
    return watch("nom") !== "";
  };

  const handleDeleteIngredient = async (id: string) => {
    const response = await dispatch(supprimerUnIngredientThunk(id)).unwrap();
    if (response) {
      getIngredients();
    }
  };

  return (
    <>
      <Header />
      <main
        id="ingredients"
        className="border-t border-(--border) bg-(--card)/60 min-h-screen"
      >
        <div className="max-w-6xl mx-auto px-6 py-16">
          <TitlePage title="Gérer les ingrédients" label="Le garde-manger" />

          <form
            onSubmit={handleSubmit(handleSubmitIngredient)}
            className="flex flex-col md:flex-row gap-3 md:items-end bg-(--card) border border-(--border) rounded-[28px] p-5"
          >
            <div className="flex-3 [&>div]:w-full!">
              <Input
                label="Nom"
                nativeOptions={{
                  type: "text",
                  placeholder: "Ex. Farine T55",
                  ...register("nom"),
                }}
              />
            </div>
            <div className="w-full md:w-40">
              <label className="block text-xs font-medium text-(--ink)/50 mb-1">
                Catégorie
              </label>
              <select
                id="new-ing-category"
                className="rounded-2xl w-full bg-(--bg)/50 border border-(--border) px-4 py-2.5 text-sm focus:border-(--accent)"
                {...register("category")}
              >
                {[
                  ...categoriesListe,
                  {
                    id: "",
                    nom: "Autre",
                    type: TypeCategoryEnum.INGREDIENT,
                  },
                ]
                  .filter(
                    (categorie) =>
                      categorie.type === TypeCategoryEnum.INGREDIENT,
                  )
                  .map((categorie) => (
                    <option value={categorie.id}>{categorie.nom}</option>
                  ))}
              </select>
            </div>
            <Button
              nativeOptions={{
                type: "submit",
              }}
              disabled={!formCorrectToSubmit()}
              type={
                formCorrectToSubmit()
                  ? ButtonTypeEnum.SECONDARY
                  : ButtonTypeEnum.SECONDARY_LIGHT
              }
            >
              Ajouter
            </Button>
          </form>
        </div>

        <section id="recettes" className="max-w-6xl mx-auto px-6 pb-6">
          <Input
            nativeOptions={{
              placeholder: "Rechercher un ingrédient…",
              value: inputRecherche,
              onChange: (e) => setInputRecherche(e.target.value),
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
            headTable={["Nom", "Catégorie"]}
            itemDeletable
          >
            <>
              {ingredientListe.map((ingredient, index) => (
                <IngredientItem
                  key={`ingredient_ingredient_${index}`}
                  id={ingredient.id}
                  title={ingredient.nom}
                  category={ingredient.category?.nom ?? "Autre"}
                  deletable
                  handleDeleteIngredient={() => handleDeleteIngredient(ingredient.id)}
                />
              ))}
            </>
          </Table>
        </section>
      </main>
      <Footer />
    </>
  );
};
