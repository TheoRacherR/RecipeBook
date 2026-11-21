import { Input } from "@components/Input";
import { Table } from "@components/Table";
import { useDispatch, useSelector } from "@config/store/store";
import { useEffect, useState } from "react";
import {
  ajouterOuModifierUnJourThunk,
  recupererDetaisJourThunk,
} from "@config/store/slice/dayCalendar/dayCalendarThunks";
import { selectRecipeListeRecettesParTexte } from "@config/store/slice/recipe/recipeSelectors";
import { RecipeItem } from "@components/Recipe/RecipeItem";
import { recupererRecettesParTexteThunk } from "@config/store/slice/recipe/recipeThunks";
import type { ReponseRecipeData } from "@config/models/Recipe.model";
import { RecipeCard } from "@components/Recipe/RecipeCard";

interface SectionModaleProps {
  title: string;
  date: Date;
  lunchRecipe: boolean;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  detail: ReponseRecipeData | undefined;
}

export const SectionModale = ({
  title,
  date,
  lunchRecipe,
  open,
  onOpen,
  onClose,
  detail,
}: SectionModaleProps) => {
  const dispatch = useDispatch();

  const recipeListe = useSelector(selectRecipeListeRecettesParTexte);

  const [inputRecherche, setInputRecherche] = useState<string>("");
  const getRecipes = async () => {
    await dispatch(
      recupererRecettesParTexteThunk({
        texte: inputRecherche,
        params: { size: 10, page: 1, category: [] },
      }),
    );
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      getRecipes();
    }, 1000);
    return () => clearTimeout(timer);
  }, [inputRecherche]);

  const handleSelectThisRecipe = async (id: string) => {
    const response = await dispatch(
      ajouterOuModifierUnJourThunk({
        date,
        recipeEveningId: lunchRecipe ? undefined : id,
        recipeLunchId: lunchRecipe ? id : undefined,
      }),
    ).unwrap();

    if (response) {
      await dispatch(recupererDetaisJourThunk(date.getTime()));
      onClose();
    }
  };

  useEffect(() => {
    getRecipes();
  }, []);

  return (
    <div className="flex flex-col gap-3 w-full">
      <p className="text-(--accent) text-2xl font-(family-name:--serif)">
        {title} :
      </p>
      <div
        className="border-r-4! border-(--accent)! relative bg-gray-100 rounded-xl p-6 cursor-pointer hover:bg-gray-50"
        onClick={() => (open ? onClose() : onOpen())}
      >
        {detail ? (
          <RecipeCard
            title={detail.nom}
            duration={detail.preparationTime}
            description={detail.description}
            nbPerson={detail.numberPeople}
            level={detail.difficulty}
          />
        ) : (
          <svg
            className="mx-auto"
            viewBox="0 0 24 24"
            fill="none"
            width="30"
            height="30"
          >
            <path
              d="M6 12H18M12 6V18"
              stroke="#364153"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            ></path>
          </svg>
        )}
      </div>
      {open && (
        <>
          <Input
            nativeOptions={{
              placeholder: "Rechercher une recette…",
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
            className="w-full! mt-10"
          />
          <Table headTable={["Nom", "Catégorie"]}>
            <>
              {recipeListe?.data.map((recipe) => (
                <RecipeItem
                  key={`recipe_item_${recipe.id}`}
                  title={recipe.nom}
                  difficulty={recipe.difficulty}
                  onClick={() => handleSelectThisRecipe(recipe.id)}
                />
              ))}
            </>
          </Table>
        </>
      )}
    </div>
  );
};
