import { ButtonShapeEnum, ButtonSizeEnum, type ButtonTypeEnum } from "@enums/Button.enum";
import { ButtonShapeType, ButtonSizeType, ButtonStyleType } from "@utils/cleButton.utils";
import type { JSX } from "react/jsx-runtime";

interface ButtonProps {
  children: string | JSX.Element | JSX.Element[];
  type: ButtonTypeEnum;
  size?: ButtonSizeEnum;
  shape?: ButtonShapeEnum;
  className?: string;
  onClick?: () => void;
}

export const Button = ({ children, type, size, shape, className, onClick }: ButtonProps) => {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full transition-colors ${ButtonSizeType[size ?? ButtonSizeEnum.MEDIUM]} ${ButtonShapeType[shape ?? ButtonShapeEnum.NORMAL]} ${ButtonStyleType[type]} ${className}`}
    >
      {children}
    </button>
  );
};
