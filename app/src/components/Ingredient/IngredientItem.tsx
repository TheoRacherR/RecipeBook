import { ButtonDelete } from '@components/ButtonDelete'

export interface IngredientItemProps {
  title: string;
  category: string;
  unity: string;
  deletable?: boolean;
}

export const IngredientItem = ({ title, category, unity, deletable }: IngredientItemProps) => {
  return (
    <tr className="cursor-pointer last:rounded-b-[28px] grid grid-cols-[1fr_140px_100px_60px] px-6 py-3 items-center text-sm border-(--card)/60 border border-t-0 hover:bg-(--bg)/60">
      <th scope="row" className="font-medium text-left">{title}</th>
      <td className="text-(--ink)/60">{category}</td>
      <td className="text-(--ink)/60">{unity}</td>
      {deletable && <ButtonDelete />}
      
    </tr>
  )
}
