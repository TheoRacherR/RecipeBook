import { ButtonDelete } from '@components/ButtonDelete'

export interface IngredientItemProps {
  id: string;
  title: string;
  category: string;
  deletable?: boolean;
  handleDeleteIngredient?: () => void;
  onClick?: () => void
}

export const IngredientItem = ({ title, category, deletable, handleDeleteIngredient, onClick }: IngredientItemProps) => {
  return (
    <tr className="cursor-pointer last:rounded-b-[28px] grid grid-cols-[1fr_140px_100px_60px] px-6 py-3 items-center text-sm border-(--card)/60 border border-t-0 hover:bg-(--bg)/60" onClick={onClick}>
      <th scope="row" className="font-medium text-left">{title}</th>
      <td className="text-(--ink)/60">{category}</td>
      <td>{deletable && <ButtonDelete nativeOptions={{
        onClick: handleDeleteIngredient
      }}/>}</td>
    </tr>
  )
}
