import { Button } from "@components/Button";
import { ButtonDelete } from "@components/ButtonDelete";
import { Input } from "@components/Input";
import { TitlePage } from "@components/TitlePage";
import { ButtonTypeEnum } from "@enums/Button.enum";
import { UnityEnum } from "@enums/Unity.enum";

export const PageNewIngredient = () => {
  return (
    <section id="ingredients" className="border-t border-(--border) bg-(--card)/60 min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <TitlePage title="Gérer les ingrédients" label="Le garde-manger" />

        {/* <!-- Formulaire d'ajout rapide --> */}
        <form
          id="add-ingredient-form"
          className="flex flex-col md:flex-row gap-3 md:items-end mb-8 bg-(--card) border border-(--border) rounded-[28px] p-5"
        >
          <div className="flex-1">
            <Input
              label="Nom"
              nativeOptions={{
                type: "text",
                placeholder: "Ex. Farine T55"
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

        {/* <!-- Liste des ingrédients --> */}
        <div className="bg-(--card) border border-(--border) rounded-[28px] divide-y divide-(--border) overflow-hidden">
          <div className="grid grid-cols-[1fr_140px_100px_60px] px-6 py-3 text-xs font-semibold uppercase tracking-wide text-(--ink)/40">
            <span>Nom</span>
            <span>Catégorie</span>
            <span>Unité</span>
            <span></span>
          </div>
          <div id="ingredient-table">
            <div className="ingredient-item grid grid-cols-[1fr_140px_100px_60px] px-6 py-3 items-center text-sm hover:bg-(--bg)/60">
              <span className="font-medium">Farine</span>
              <span className="text-(--ink)/60">Épicerie</span>
              <span className="text-(--ink)/60">g</span>
              <ButtonDelete />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
