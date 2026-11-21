import type { JSX } from "react/jsx-runtime";

interface TableProps {
  headTable: string[];
  className?: string;
  itemDeletable?: boolean;
  children: JSX.Element
}

export const Table = ({ headTable, className, children }: TableProps) => {
  return (
    <table className={`bg-(--card) w-full rounded-2xl divide-y divide-(--border) overflow-hidden ${className ?? ''}`}>
      <thead>
        <tr className={`grid grid-cols-[1fr_140px_100px_60px] px-6 py-3 text-xs font-semibold uppercase tracking-wide text-(--ink)/40 rounded-t-2xl text-left border-(--card)/60 border! border-b-0!`}>
          {headTable.map((item, index) => (
            <th scope="col" key={`ingredient_head_${index}`}>{item}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {children}
      </tbody>
    </table>
  )
}
