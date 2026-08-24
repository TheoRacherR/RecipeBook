import type { JSX } from "react/jsx-runtime";

interface DayCellProps {
  children?: JSX.Element;
  number: number;
  selected?: boolean;
  transparent?: boolean;
}

export const DayCell = ({ children, number, selected, transparent }: DayCellProps) => {
  return (
    <div className={`day-cell rounded-2xl p-3 min-h-27 ${transparent ? 'border-transparent' : 'border-(--border) bg-(--card)'} ${selected ? 'border-2 bg-(--accent)/10!' : 'border'} ${children ? 'flex flex-col gap-1.5' : ''}`}>
      <span className={`text-sm ${transparent ? 'text-(--ink)/25' : 'font-medium'} ${selected ? 'font-semibold text-(--accent)' : ''}`}>{number}</span>
      {children}
    </div>
  )
}
