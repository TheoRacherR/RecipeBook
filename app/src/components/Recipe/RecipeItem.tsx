import type { DifficulteEnum } from "@config/enums/Difficulte.enum";

export interface RecipeItemProps {
  title: string;
  difficulty: DifficulteEnum;
  onClick?: () => void
}

export const RecipeItem = ({ title, difficulty, onClick }: RecipeItemProps) => {
  return (
    <tr className="cursor-pointer last:rounded-b-[28px] grid grid-cols-[1fr_140px_100px_60px] px-6 py-3 items-center text-sm border-(--card)/60 border border-t-0 hover:bg-(--bg)/60" onClick={onClick}>
      <th scope="row" className="font-medium text-left">{title}</th>
      <td className="text-(--ink)/60">{difficulty}</td>
    </tr>
  )
}
