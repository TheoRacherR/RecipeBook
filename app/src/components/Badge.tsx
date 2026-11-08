import { ButtonShapeEnum, ButtonSizeEnum, type ButtonTypeEnum } from "@enums/Button.enum";
import { BadgeStyleType } from "@utils/cleBadge.utils";
import { ButtonShapeType, ButtonSizeType } from "@utils/cleButton.utils";
import { type JSX } from "react";

interface BadgeProps {
  children: string | JSX.Element | JSX.Element[];
  type: ButtonTypeEnum;
  size?: ButtonSizeEnum;
  shape?: ButtonShapeEnum;
  className?: string;
}

export const Badge = ({ children, type, size, shape, className }: BadgeProps) => {
  return (
    <div
      className={`rounded-full transition-colors ${ButtonSizeType[size ?? ButtonSizeEnum.MEDIUM]} ${ButtonShapeType[shape ?? ButtonShapeEnum.NORMAL]} ${BadgeStyleType[type]} ${className}`}
    >
      {children}
    </div>
  );
};
