import { useEffect, useState } from "react";
import { Input } from "@components/Input";

interface InputSelectorProps {
  label?: string;
  className?: string;
  classNameDiv?: string;
  nativeOptions: React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  >;
}

export const InputSelector = ({
  label,
  className,
  classNameDiv,
  nativeOptions,
}: InputSelectorProps) => {
  const [listResult, setListResult] = useState<unknown[]>([]);
  const [input, setInput] = useState<boolean>(false);

  const focusInput = (value: boolean) => {
    setInput(value);
  }

  useEffect(() => {
    if (nativeOptions.value === "" && listResult.length > 0) {
      // deleteList();
    } else {
      const timer = setTimeout(() => {
        setListResult([]);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [nativeOptions.onChange]);

  return (
    <div className={`w-fit relative ${classNameDiv}`}>
      <Input
        label={label}
        className={className}
        nativeOptions={{
          ...nativeOptions,
          onFocus: () => focusInput(true),
          onBlur: () => focusInput(false),
        }}
      />
      {input && (
        <div className="absolute ml-3  w-[calc(100%-1.5rem)] bg-red-600 z-100 p-2">
          <p>fdjgfd</p>
          <p>fdjgfd</p>
          <p>fdjgfd</p>
          <p>fdjgfd</p>
          <p>fdjgfd</p>
          <p>fdjgfd</p>
        </div>
      )}
    </div>
  );
};
