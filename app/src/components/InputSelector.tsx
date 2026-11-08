import { useEffect, useState, type JSX } from "react";
import { Input } from "@components/Input";

interface InputSelectorProps {
  label?: string;
  className?: string;
  classNameDiv?: string;
  nativeOptions?: React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  >;
  children?: JSX.Element[];
  dispatchElement: (value: string) => void;
  value: string;
  setValue: React.Dispatch<React.SetStateAction<string>>;
}

export const InputSelector = ({
  label,
  className,
  classNameDiv,
  nativeOptions,
  children,
  dispatchElement,
  value,
  setValue,
}: InputSelectorProps) => {
  const [input, setInput] = useState<boolean>(false);


  const focusInput = (value: boolean) => {
    if (!value) {
      const timer = setTimeout(() => {
        setInput(value);
      }, 100);
      return () => clearTimeout(timer);
    }
    setInput(value);
  }

  useEffect(() => {
    if (value !== "") {
      const timer = setTimeout(() => {
        dispatchElement(value);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [value]);

  return (
    <div className={`w-fit relative ${classNameDiv}`}>
      <Input
        label={label}
        className={className}
        nativeOptions={{
          ...nativeOptions,
          value: value,
          onChange: (e) => setValue(e.target.value ?? ''),
          onFocus: () => focusInput(true),
          onBlur: () => focusInput(false),
        }}
      />
      {input && children && children.length > 0 && (
        <div className="absolute ml-3 mt-px w-[calc(100%-1.5rem)] bg-white border-2 border-t-0 border-(--accent)! z-100 cursor-pointer">
          {children}
        </div>
      )}
    </div>
  );
};
