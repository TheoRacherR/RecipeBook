import type { JSX } from "react";

interface InputProps {
  label?: string;
  className?: string;
  nativeOptions?: React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  >;
  icon?: JSX.Element;
}

export const Input = ({ label, className, nativeOptions, icon }: InputProps) => {
  return (
    <>
      {label &&
        <label className="block text-sm font-medium mb-1.5">{label}</label>
      }
      <div className={`relative my-auto md:w-72 ${className ?? ''}`}>
        {icon}
        <input
          className={`${icon ? 'bg-(--card) rounded-full pl-10 pr-4' : 'bg-(--bg)/50 rounded-2xl px-4'} w-full! text-sm placeholder:text-(--ink)/40 border border-(--border) py-2.5 focus:border-(--accent) transition-colors`}
          {...nativeOptions}
        />
      </div>
    </>
  );
};

// 