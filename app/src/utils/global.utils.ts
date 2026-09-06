import { path } from "@utils/path"

export const capitalize = (word: string) => {
  return word.charAt(0).toUpperCase() + word.slice(1)
}

export const routeUtils = [
  {
    label: 'Recette',
    mainRoute: path.listRecipe,
    relatedRoute: [
      path.listRecipe,
      path.newRecipe,
      path.home,
    ]
  },
  {
    label: 'Ingrédients',
    mainRoute: path.ingredient,
    relatedRoute: [
      path.ingredient,
    ]
  },
  {
    label: 'Calendrier',
    mainRoute: path.calendar,
    relatedRoute: [
      path.calendar,
    ]
  },
];
