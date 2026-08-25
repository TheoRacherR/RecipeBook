import { Link } from 'react-router'

interface CardRecipeCalendarProps {
  children: string;
  link: string;
  transparent?: boolean;
  selected?: boolean;
}

export const CardRecipeCalendar = ({ children, link, transparent, selected }: CardRecipeCalendarProps) => {
  return (
    <Link to={link} className={`flex items-center gap-1.5 text-xs ${selected ? `bg-(--card)! hover:bg-white shadow-sm` : `bg-(--accent)/15 hover:bg-(--accent)/25`} ${transparent ? 'text-(--ink)/30!' : 'text-(--ink)!'} px-2 py-1 rounded-full transition-colors truncate`}>
      <span className="w-1.5 h-1.5 rounded-full bg-(--accent) shrink-0"></span>
      {children}
    </Link>
  )
}
