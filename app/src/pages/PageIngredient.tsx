import { Button } from "@components/Button";
import { ButtonDelete } from "@components/ButtonDelete";
import { Input } from "@components/Input";
import { TitlePage } from "@components/TitlePage";
import { ButtonTypeEnum } from "@enums/Button.enum";
import { UnityEnum } from "@enums/Unity.enum";
import { Header } from "@components/Global/Menu/Header";
import { Footer } from "@components/Global/Footer/Footer";

export const PageIngredient = () => {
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
                <option>Épicerie</option>
                <option>Fruit</option>
                <option>Légume</option>
                <option>Viande</option>
                <option>Poisson</option>
                <option>Produit laitier</option>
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
          <div className="flex justify-end">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4">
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
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-6 pb-20">
          <table className="bg-(--card) w-full border border-(--border) rounded-[28px] divide-y divide-(--border) overflow-hidden">
            <tr className="grid grid-cols-[1fr_140px_100px_60px] px-6 py-3 text-xs font-semibold uppercase tracking-wide text-(--ink)/40 text-left">
              <th scope="col">Nom</th>
              <th scope="col">Catégorie</th>
              <th scope="col">Unité</th>
              <th scope="col"></th>
            </tr>
            <tr className="ingredient-item grid grid-cols-[1fr_140px_100px_60px] px-6 py-3 items-center text-sm hover:bg-(--bg)/60">
              <th scope="row" className="font-medium text-left">Farine</th>
              <td className="text-(--ink)/60">Épicerie</td>
              <td className="text-(--ink)/60">g</td>
              <ButtonDelete />
            </tr>
            <tr className="ingredient-item grid grid-cols-[1fr_140px_100px_60px] px-6 py-3 items-center text-sm hover:bg-(--bg)/60">
              <th className="font-medium text-left">Farine</th>
              <td className="text-(--ink)/60">Épicerie</td>
              <td className="text-(--ink)/60">g</td>
              <ButtonDelete />
            </tr>
          </table>
        </section>
      </main>
      <Footer />
    </>
  );
};
