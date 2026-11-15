const BASE_URL_CATEGORY = '/category';
const BASE_URL_DAY_CALENDAR = '/day-calendar';
const BASE_URL_INGREDIENT = '/ingredient';
const BASE_URL_RECIPE = '/recipe';
const BASE_URL_TAG = '/tag';
const BASE_URL_STEP = '/step';

export const Endpoints = {
  category: {
    recupererListeCategories: () => `${BASE_URL_CATEGORY}`,
  },
  dayCalendar: {
    ajouterUnJourCalendrier: () => `${BASE_URL_DAY_CALENDAR}`,
    recupererUneListeJourCalendrier: (startDate: string, endDate: string) => `${BASE_URL_DAY_CALENDAR}/month/${startDate}/${endDate}`,
    recupererUnJourCalendrier: (date: string) => `${BASE_URL_DAY_CALENDAR}/day/${date}`,
  },
  ingredient: {
    ajouterUnIngredient: () => `${BASE_URL_INGREDIENT}`,
    recupererListeIngredient: () => `${BASE_URL_INGREDIENT}/recherche/`,
    recupererListeIngredientParTexte: (text: string) => `${BASE_URL_INGREDIENT}/recherche/${text}`,
    supprimerUnIngredient: (id: string) => `${BASE_URL_INGREDIENT}/${id}`,
  },
  recipe: {
    ajouterRecette: () => `${BASE_URL_RECIPE}`,
    recupererListeRecettes: () => `${BASE_URL_RECIPE}/liste`,
    recupererRecettesParTexte: (texte: string) => `${BASE_URL_RECIPE}/recherche/${texte ?? ''}`,
    supprimerUneRecette: (id: string) => `${BASE_URL_RECIPE}/${id}`
  },
  tag: {
    supprimerUnTag: (id: string) => `${BASE_URL_TAG}/${id}`
  },
  step: {
    supprimerUneEtape: (id: string) => `${BASE_URL_STEP}/${id}`
  },
}