import { ButtonShapeEnum, ButtonSizeEnum, ButtonTypeEnum } from "@enums/Button.enum";


export const buttonStyleType = (type: ButtonTypeEnum, disabled?: boolean) => {
  switch(type) {
    case ButtonTypeEnum.NORMAL:
      return `text-sm font-semibold bg-(--accent)/10! text-(--accent)! ${disabled ? 'cursor-not-allowed' : 'hover:text-(--ink)! hover:bg-(--accent)/20!'}`;
    case ButtonTypeEnum.NORMAL_SELECTED:
      return `text-sm font-semibold bg-(--accent)/10! text-(--accent)!  ${disabled ? 'cursor-not-allowed' : 'hover:text-(--ink)! hover:bg-(--accent)/20!'}`;
    case ButtonTypeEnum.NORMAL_SEMI:
      return `text-sm font-semibold border border-(--ink)/20  ${disabled ? 'cursor-not-allowed' : 'hover:bg-(--accent)/10'}`;
    case ButtonTypeEnum.SECONDARY_LIGHT:
      return `text-sm font-medium bg-(--bg)/40! text-(--ink)/50!  ${disabled ? 'cursor-not-allowed' : 'hover:text-(--ink)! hover:bg-(--bg)!'}`;
    case ButtonTypeEnum.SECONDARY:
      return `text-sm font-semibold bg-(--ink)! text-(--bg)!  ${disabled ? 'cursor-not-allowed' : 'hover:bg-(--accent)!'}`;
  }
};

export const ButtonSizeType: Record<string, string> = {
  [ButtonSizeEnum.SMALL]:
    "",
  [ButtonSizeEnum.MEDIUM]:
    "px-3 py-1.5",
  [ButtonSizeEnum.LARGE]:
    "px-6 py-3",
};

export const ButtonShapeType: Record<string, string> = {
  [ButtonShapeEnum.NORMAL]:
    "flex justify-center gap-1",
  [ButtonShapeEnum.SQUARE]:
    "flex flex-col items-center justify-center gap-1 p-1.5! ",
};
