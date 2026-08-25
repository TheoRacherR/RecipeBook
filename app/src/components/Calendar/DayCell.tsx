import { type JSX } from "react";

interface DayCellProps {
  children?: JSX.Element;
  number: number;
  selected?: boolean;
  transparent?: boolean;
  onClick?: () => void;
}

export const DayCell = ({ children, number, selected, transparent, onClick }: DayCellProps) => {
  return (
    <div onClick={onClick} className={`day-cell rounded-2xl p-3 min-h-27 ${transparent ? 'border-transparent' : 'border-(--border) bg-(--card) cursor-pointer'} ${selected ? 'border-2 bg-(--accent)/10!' : 'border'} ${children ? 'flex flex-col gap-1.5' : ''}`}>
      <span className={`text-sm ${transparent ? 'text-(--ink)/25' : 'font-medium'} ${selected ? 'font-semibold text-(--accent)' : ''}`}>{number}</span>
      {children}
    </div>
  )
}
