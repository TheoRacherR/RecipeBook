import { ButtonShapeEnum, ButtonSizeEnum, type ButtonTypeEnum } from "@enums/Button.enum";
import { ButtonShapeType, ButtonSizeType, buttonStyleType } from "@utils/cleButton.utils";
import { type JSX } from "react";

interface ButtonProps {
  children: string | JSX.Element | JSX.Element[];
  type: ButtonTypeEnum;
  size?: ButtonSizeEnum;
  shape?: ButtonShapeEnum;
  className?: string;
  onClick?: () => void;
  nativeOptions?: React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  >;
  disabled?: boolean;
}

export const Button = ({ children, type, size, shape, className, onClick, nativeOptions, disabled }: ButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full transition-colors ${ButtonSizeType[size ?? ButtonSizeEnum.MEDIUM]} ${ButtonShapeType[shape ?? ButtonShapeEnum.NORMAL]} ${buttonStyleType(type, disabled)} ${className}`}
      {...nativeOptions}
      disabled={disabled}
    >
      {children}
    </button>
  );
};
