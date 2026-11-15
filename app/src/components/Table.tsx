import { IngredientItem, type IngredientItemProps } from "@components/Ingredient/IngredientItem";

interface TableProps {
  headTable: string[];
  ingredientList: IngredientItemProps[];
  className?: string;
  itemDeletable?: boolean;
}

export const Table = ({ headTable, ingredientList, itemDeletable, className }: TableProps) => {
  return (
    <table className={`bg-(--card) w-full rounded-2xl divide-y divide-(--border) overflow-hidden ${className ?? ''}`}>
      <thead>
        <tr className={`grid grid-cols-[1fr_140px_100px_60px] px-6 py-3 text-xs font-semibold uppercase tracking-wide text-(--ink)/40 rounded-t-2xl text-left border-(--card)/60 border! border-b-0!`}>
          {headTable.map((item, index) => (
            <th scope="col" key={`ingredient_head_${index}`}>{item}</th>
          ))}
        </tr>
      </thead>
      <tbody className="">
        {ingredientList.map((item, index) => (
          <IngredientItem key={`ingredient_body_${index}`} id={item.id} title={item.title} category={item.category} deletable={itemDeletable} handleDeleteIngredient={item.handleDeleteIngredient}/>
        ))}
      </tbody>
    </table>
  )
}
