import { type JSX } from "react";

interface ButtonPaginationProps {
  children: string | JSX.Element;
  className?: string;
  onClick?: () => void;
}

export const ButtonPagination = ({ children, className, onClick }: ButtonPaginationProps) => {
  return (
    <button onClick={onClick} className={`w-10 h-10 rounded-full border border-border bg-(--card) flex items-center justify-center transition-colors ${className}`}>
    {children}
  </button>
  )
}
