import * as Yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { Button } from "@components/Button";
import { ButtonDelete } from "@components/ButtonDelete";
import { Input } from "@components/Input";
import { TitlePage } from "@components/TitlePage";
import { ButtonSizeEnum, ButtonTypeEnum } from "@enums/Button.enum";
import { UnityEnum } from "@config/enums/Unity.enum";
import { Header } from "@components/Global/Menu/Header";
import { Footer } from "@components/Global/Footer/Footer";
import { InputSelector } from "@components/InputSelector";
import { ButtonAdd } from "@components/ButtonAdd";
import { DifficulteEnum } from "@config/enums/Difficulte.enum";
import type { AjoutRecipe } from "@config/models/Recipe.model";
import { useEffect, useState } from "react";
import type { IngredientRecipeCreation } from "@config/models/IngredientRecipe.model";
import { useDispatch, useSelector } from "@config/store/store";
import { selectIngredientListeIngredientParTexte } from "@config/store/slice/ingredient/ingredientSelectors";
import { rechercheUnIngredientParTexteThunk } from "@config/store/slice/ingredient/ingredientThunks";
import { Badge } from "@components/Badge";
import type { StepCreationType } from "@config/models/Step.model";
import { SvgDelete } from "@components/SvgDelete";
import { useNavigate } from "react-router";
import { path } from "@utils/path";
import { ajouterUneRecetteThunk } from "@config/store/slice/recipe/recipeThunks";

export const PageNewRecipe = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const ingredientFormDefault: IngredientRecipeCreation = {
    quantity: 1,
    unity: UnityEnum.GRAMME,
    ingredient: {
      id: "",
      label: "",
    },
  };

  const [ingredientCurrentForm, setIngredienttCurrentForm] =
    useState<IngredientRecipeCreation>(ingredientFormDefault);
  const [ingredientInput, setIngredientInput] = useState<string>("");
  const [ingredientForm, setIngredientForm] = useState<
    IngredientRecipeCreation[]
  >([]);

  const [stepForm, setStepForm] = useState<StepCreationType[]>([
    { order: 1, description: "" },
  ]);

  const [tagInput, setTagInput] = useState<string>("");
  const [tagForm, setTagForm] = useState<string[]>([]);

  const schema: Yup.ObjectSchema<AjoutRecipe> = Yup.object({
    nom: Yup.string().required(),
    description: Yup.string().required(),
    numberPeople: Yup.number().min(1).required(),
    preparationTime: Yup.number().min(1).required(),
    cookingTime: Yup.number().min(1).required(),
    difficulty: Yup.mixed<DifficulteEnum>()
      .oneOf(Object.values(DifficulteEnum))
      .required(),
    category: Yup.array(Yup.string().required()).default([]).required(),
    tags: Yup.array()
      .of(Yup.object({ nom: Yup.string().required() }))
      .default([])
      .min(1)
      .required(),
    ingredient: Yup.array()
      .of(
        Yup.object({
          quantity: Yup.number().min(1).required(),
          unity: Yup.mixed<UnityEnum>()
            .oneOf(Object.values(UnityEnum))
            .required(),
          ingredient: Yup.object({
            id: Yup.string().required(),
            label: Yup.string().required(),
          }),
        }).default(ingredientFormDefault),
      )
      .min(1)
      .required(),
    step: Yup.array()
      .of(
        Yup.object({
          order: Yup.number().min(1).required(),
          description: Yup.string().required(),
        }),
      )
      .default([]),
  });

  const { watch, register, setValue, handleSubmit } = useForm<AjoutRecipe>({
    resolver: yupResolver(schema),
    defaultValues: {
      numberPeople: 1,
      preparationTime: 20,
      cookingTime: 10,
    },
  });

  const nom = watch("nom");
  const description = watch("description");
  const numberPeople = watch("numberPeople");
  const preparationTime = watch("preparationTime");
  const cookingTime = watch("cookingTime");
  const difficulty = watch("difficulty");
  const ingredient = watch("ingredient");
  const step = watch("step");
  const tags = watch("tags");

  const recupererListeIngredient = useSelector(
    selectIngredientListeIngredientParTexte,
  );

  const onClickElement = (id: string, label: string) => {
    setIngredienttCurrentForm((prev) => ({
      ...prev,
      ingredient: {
        id,
        label,
      },
    }));
  };

  const handleAddIngredient = () => {
    if (ingredentCanBeAdded()) {
      setIngredientForm((prev) => [...prev, ingredientCurrentForm]);
      setIngredienttCurrentForm(ingredientFormDefault);
      setIngredientInput("");
    }
  };

  const ingredentCanBeAdded = () => {
    return !!(
      ingredientCurrentForm.unity &&
      ingredientCurrentForm.quantity > 0 &&
      ingredientCurrentForm.ingredient &&
      ingredientCurrentForm.ingredient.id !== "" &&
      ingredientCurrentForm.ingredient.label !== ""
    );
  };

  useEffect(() => {
    setValue("ingredient", ingredientForm);
    setValue(
      "step",
      stepForm.filter((step) => step.description !== ""),
    );
    setValue(
      "tags",
      tagForm.map((tag) => ({ nom: tag })),
    );
  }, [ingredientForm, stepForm, tagForm]);

  const handleAddStep = () => {
    setStepForm((prev) => [
      ...prev,
      { order: prev.length + 1, description: "" },
    ]);
  };
  const handleDeleteStep = (orderToDelete: number) => {
    setStepForm((prev) => prev.filter((step) => step.order !== orderToDelete));
  };

  const handleAddTag = () => {
    setTagForm((prev) => [...prev, tagInput]);
    setTagInput("");
  };
  const handleDeleteTag = (index: number) => {
    setTagForm([...tagForm.slice(0, index), ...tagForm.slice(index + 1)]);
  };

  const canForBeSend = () => {
    if (!nom || nom === "") {
      return false;
    }
    if (!description || description === "") {
      return false;
    }
    if (!numberPeople || numberPeople <= 0) {
      return false;
    }
    if (!preparationTime || preparationTime <= 0) {
      return false;
    }
    if (!cookingTime || cookingTime <= 0) {
      return false;
    }
    if (!difficulty) {
      return false;
    }
    if (ingredient.length === 0) {
      return false;
    }
    if (step.length === 0) {
      return false;
    }
    if (tags.length === 0) {
      return false;
    }
    return true;
  };

  const handleSendNewRecipe = async (data: AjoutRecipe) => {
    try {
      await dispatch(ajouterUneRecetteThunk(data)).unwrap();
      return navigate(path.listRecipe);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      <Header />
      <main
        id="nouvelle-recette"
        className="border-t border-(--border) bg-(--card)/60 min-h-screen"
      >
        <div className="max-w-4xl mx-auto px-6 py-16">
          <TitlePage title="Créer une recette" label="Nouvelle fiche" />
          <form
            onSubmit={handleSubmit(handleSendNewRecipe)}
            className="bg-(--card) border border-(--border) rounded-4xl p-6 md:p-10 space-y-10"
          >
            {/* Informations générales */}
            <div className="space-y-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-(--ink)/50">
                Informations générales
              </h3>

              <div>
                <Input
                  label="Titre de la recette"
                  nativeOptions={{
                    type: "text",
                    placeholder: "Ex: Lasagnes",
                    ...register("nom"),
                  }}
                />
              </div>

              <div>
                <label className="block text-sm font-medium mb-1.5">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Une courte description qui donne envie…"
                  className="text-sm w-full bg-(--bg)/50 border border-(--border) rounded-2xl px-4 py-2.5 resize-none focus:border-(--accent) transition-colors"
                  {...register("description")}
                ></textarea>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <Input
                    label="Personnes"
                    className="w-fit!"
                    nativeOptions={{
                      type: "number",
                      min: "1",
                      ...register("numberPeople"),
                    }}
                  />
                </div>

                <div>
                  <Input
                    label="Préparation"
                    className="w-fit!"
                    nativeOptions={{
                      type: "number",
                      min: 1,
                      placeholder: "55 min",
                      ...register("preparationTime"),
                    }}
                  />
                </div>

                <div>
                  <Input
                    label="Cuisson"
                    className="w-fit!"
                    nativeOptions={{
                      type: "number",
                      min: 1,
                      placeholder: "35 min",
                      ...register("cookingTime"),
                    }}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-1.5">
                    Difficulté
                  </label>
                  <select
                    className="w-full bg-(--bg)/50 border border-(--border) rounded-2xl px-4 py-2.5 focus:border-(--accent) transition-colors"
                    {...register("difficulty")}
                  >
                    {Object.values(DifficulteEnum).map((value, index) => (
                      <option key={index} value={value}>
                        {value}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="border-t-[1.5px] border-dashed border-[#1B5C48] opacity-20"></div>

            {/* Ingredients */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-(--ink)/50">
                  Ingrédients
                </h3>
                <Badge type={ButtonTypeEnum.NORMAL}>
                  Ajouter un ingrédient
                </Badge>
              </div>

              <div id="ingredient-list" className="space-y-3">
                <div className="flex gap-3 items-center mb-10">
                  <Input
                    className="w-30!"
                    nativeOptions={{
                      type: "number",
                      placeholder: "Qté",
                      min: 0,
                      value: ingredientCurrentForm.quantity,
                      onChange: (e) => {
                        setIngredienttCurrentForm((prev) => ({
                          ...prev,
                          quantity: parseInt(e.target.value),
                        }));
                      },
                    }}
                  />
                  <select
                    className="bg-(--bg)/50 border border-(--border) rounded-full px-3 py-2 text-sm focus:border-(--accent)"
                    value={ingredientCurrentForm.unity}
                    onChange={(e) => {
                      setIngredienttCurrentForm((prev) => ({
                        ...prev,
                        unity: e.target.value as UnityEnum,
                      }));
                    }}
                  >
                    {Object.values(UnityEnum).map((itemUnity) => (
                      <option key={`unity-${itemUnity}`} value={itemUnity}>
                        {itemUnity}
                      </option>
                    ))}
                  </select>
                  <InputSelector
                    classNameDiv="w-[stretch]!"
                    className="w-full!"
                    dispatchElement={(value: string) =>
                      dispatch(rechercheUnIngredientParTexteThunk(value))
                    }
                    value={ingredientInput}
                    setValue={setIngredientInput}
                  >
                    {recupererListeIngredient &&
                      recupererListeIngredient.map((item) => (
                        <p
                          key={`ingredient_${item.id}`}
                          className="text-sm p-2 hover:bg-amber-100"
                          onClick={() => {
                            onClickElement(item.id, item.nom);
                            setIngredientInput(item.nom);
                          }}
                        >
                          {item.nom}
                        </p>
                      ))}
                  </InputSelector>
                  <ButtonAdd
                    nativeOptions={{ onClick: handleAddIngredient }}
                    disabled={!ingredentCanBeAdded()}
                    active={ingredentCanBeAdded()}
                  />
                </div>
                {ingredientForm.map((item, index) => (
                  <div
                    className="flex gap-3 items-center"
                    key={`ingredient_${index}`}
                  >
                    <Input
                      className="w-30!"
                      nativeOptions={{
                        type: "number",
                        value: item.quantity,
                        disabled: true,
                      }}
                    />
                    <select
                      className="bg-(--bg)/50 border border-(--border) rounded-full px-3 py-2 text-sm focus:border-(--accent)"
                      value={item.unity}
                      disabled
                    >
                      {Object.values(UnityEnum).map((itemUnity) => (
                        <option value={itemUnity}>{itemUnity}</option>
                      ))}
                    </select>
                    <Input
                      className="w-[stretch]!"
                      nativeOptions={{
                        type: "text",
                        value: item.ingredient?.label,
                        disabled: true,
                      }}
                    />
                    <ButtonDelete active />
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t-[1.5px] border-dashed border-[#1B5C48] opacity-20"></div>

            {/* Etapes */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-(--ink)/50">
                  Étapes de préparation
                </h3>
                <Badge type={ButtonTypeEnum.NORMAL}>Ajouter une étape</Badge>
              </div>

              <div id="step-list" className="space-y-3">
                {stepForm.map((item, index) => (
                  <div
                    key={`stepForm_${index}`}
                    className="step-row flex gap-3 items-start"
                  >
                    <span className="step-number mt-2 w-7 h-7 shrink-0 rounded-full bg-(--accent)/15 text-(--accent) text-xs font-semibold flex items-center justify-center">
                      {index + 1}
                    </span>
                    <textarea
                      rows={2}
                      placeholder="Décrire l'étape…"
                      className="flex-1 bg-(--bg)/50 border border-(--border) rounded-2xl px-4 py-2.5 text-sm resize-none focus:border-(--accent)"
                      value={item.description}
                      onChange={(e) => {
                        const steps = [...stepForm];
                        steps[index].description = e.target.value;
                        setStepForm(steps);
                      }}
                    ></textarea>
                    {index + 1 === stepForm.length ? (
                      <ButtonAdd
                        active
                        nativeOptions={{ onClick: handleAddStep }}
                      />
                    ) : (
                      <ButtonDelete
                        active
                        nativeOptions={{
                          onClick: () => handleDeleteStep(index + 1),
                        }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="border-t-[1.5px] border-dashed border-[#1B5C48] opacity-20"></div>

            {/* Tags */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-(--ink)/50">
                  Tags
                </h3>
              </div>

              <div id="ingredient-list" className="flex gap-4">
                <div className="flex gap-3 items-center mb-auto">
                  <Input
                    nativeOptions={{
                      type: "text",
                      placeholder: "Tag",
                      value: tagInput,
                      onChange: (e) => {
                        setTagInput(e.target.value);
                      },
                    }}
                  />
                  <ButtonAdd
                    active={tagInput !== ""}
                    disabled={tagInput === ""}
                    nativeOptions={{
                      onClick: handleAddTag,
                    }}
                  />
                </div>
                <div className="flex gap-2 justify-left flex-wrap">
                  {tagForm.map((item, index) => (
                    <Badge
                      key={`tag_preview_${index}`}
                      type={ButtonTypeEnum.NORMAL}
                      className="h-fit!"
                    >
                      <span className="flex gap-1">
                        {item}
                        <span
                          className="h-fit my-auto cursor-pointer"
                          onClick={() => handleDeleteTag(index)}
                        >
                          <SvgDelete />
                        </span>
                      </span>
                    </Badge>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2 flex flex-row-reverse items-center gap-3">
              <Button
                type={
                  canForBeSend()
                    ? ButtonTypeEnum.SECONDARY
                    : ButtonTypeEnum.SECONDARY_LIGHT
                }
                size={ButtonSizeEnum.LARGE}
                nativeOptions={{
                  type: "submit",
                }}
                disabled={!canForBeSend()}
              >
                Enregistrer la recette
              </Button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
};
