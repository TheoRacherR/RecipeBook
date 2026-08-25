import { Button } from "@components/Button";
import { ButtonDelete } from "@components/ButtonDelete";
import { Input } from "@components/Input";
import { TitlePage } from "@components/TitlePage";
import { ButtonSizeEnum, ButtonTypeEnum } from "@enums/Button.enum";
import { UnityEnum } from "@enums/Unity.enum";
import { Header } from "@components/Global/Menu/Header";
import { Footer } from "@components/Global/Footer/Footer";

export const PageNewRecipe = () => {
  return (
    <>
      <Header />
      <main
        id="nouvelle-recette"
        className="border-t border-(--border) bg-(--card)/60 min-h-screen"
      >
        <div className="max-w-4xl mx-auto px-6 py-16">
          <TitlePage title="Créer une recette" label="Nouvelle fiche" />
          <form className="bg-(--card) border border-(--border) rounded-4xl p-6 md:p-10 space-y-10">
            <div className="space-y-5">
              <h3 className="text-sm font-semibold uppercase tracking-wide text-(--ink)/50">
                Informations générales
              </h3>

              <div>
                <Input
                  label="Titre de la recette"
                  nativeOptions={{
                    type: "text",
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
                  className="w-full bg-(--bg)/50 border border-(--border) rounded-2xl px-4 py-2.5 resize-none focus:border-(--accent) transition-colors"
                ></textarea>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div>
                  <Input
                    label="Personnes"
                    nativeOptions={{
                      type: "number",
                      min: "1",
                      value: "4",
                    }}
                  />
                </div>
                <div>
                  <Input
                    label="Préparation"
                    nativeOptions={{
                      type: "text",
                    }}
                  />
                </div>
                <div>
                  <Input
                    label="Cuisson"
                    nativeOptions={{
                      type: "text",
                      placeholder: "35 min"
                    }}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1.5">
                    Difficulté
                  </label>
                  <select className="w-full bg-(--bg)/50 border border-(--border) rounded-2xl px-4 py-2.5 focus:border-(--accent) transition-colors">
                    <option>Facile</option>
                    <option>Moyen</option>
                    <option>Difficile</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="border-t-[1.5px_dashed_#1B5C48] opacity-20"></div>

            {/* <!-- Ingrédients dynamiques --> */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-(--ink)/50">
                  Ingrédients
                </h3>
                <Button type={ButtonTypeEnum.NORMAL}>
                  <>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                    Ajouter un ingrédient
                  </>
                </Button>
              </div>

              <div id="ingredient-list" className="space-y-3">
                <div className="ingredient-row grid grid-cols-[80px_110px_1fr_36px] gap-3 items-center">
                  <Input
                    nativeOptions={{
                      className: "rounded-full! py-2! text-sm!",
                      type: "number",
                      placeholder: "Qté",
                    }}
                  />
                  <select className="bg-(--bg)/50 border border-(--border) rounded-full px-3 py-2 text-sm focus:border-(--accent)">
                    {Object.values(UnityEnum).map((item) => (
                      <option value={item}>{item}</option>
                    ))}
                  </select>
                  <select className="rounded-full! text-sm! bg-(--bg)/50 border border-(--border) px-3 py-2 focus:border-(--accent)">
                    {Object.values(UnityEnum).map((item) => (
                      <option value={item}>{item}</option>
                    ))}
                  </select>
                  <ButtonDelete />
                </div>
              </div>
            </div>

            <div className="border-t-[1.5px_dashed_#1B5C48] opacity-20"></div>

            {/* <!-- Étapes dynamiques --> */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold uppercase tracking-wide text-(--ink)/50">
                  Étapes de préparation
                </h3>
                <Button type={ButtonTypeEnum.NORMAL}>
                  <>
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.2"
                    >
                      <path d="M12 5v14M5 12h14" />
                    </svg>
                    Ajouter une étape
                  </>
                </Button>
              </div>

              <div id="step-list" className="space-y-3">
                <div className="step-row flex gap-3 items-start">
                  <span className="step-number mt-2 w-7 h-7 shrink-0 rounded-full bg-(--accent)/15 text-(--accent) text-xs font-semibold flex items-center justify-center">
                    1
                  </span>
                  <textarea
                    rows={2}
                    placeholder="Décrire l'étape…"
                    className="flex-1 bg-(--bg)/50 border border-(--border) rounded-2xl px-4 py-2.5 text-sm resize-none focus:border-(--accent)"
                  ></textarea>
                  <ButtonDelete />
                </div>
              </div>
            </div>

            <div className="pt-2 flex items-center gap-3">
              <Button type={ButtonTypeEnum.SECONDARY} size={ButtonSizeEnum.LARGE}>
                Enregistrer la recette
              </Button>
              <Button
                type={ButtonTypeEnum.SECONDARY_LIGHT}
                size={ButtonSizeEnum.LARGE}
              >
                Annuler
              </Button>
            </div>
          </form>
        </div>
      </main>
      <Footer />
    </>
  );
};
