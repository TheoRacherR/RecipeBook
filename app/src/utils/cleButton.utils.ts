import { ButtonShapeEnum, ButtonSizeEnum, ButtonTypeEnum } from "@enums/Button.enum";

export const ButtonStyleType: Record<string, string> = {
  [ButtonTypeEnum.NORMAL]:
    "text-sm font-semibold bg-(--accent)/10! text-(--accent)! hover:text-(--ink)! hover:bg-(--accent)/20!",
  [ButtonTypeEnum.NORMAL_SELECTED]:
    "text-sm font-semibold bg-(--accent)/10! text-(--accent)! hover:text-(--ink)! hover:bg-(--accent)/20!",
  [ButtonTypeEnum.NORMAL_SEMI]:
    'text-sm font-semibold border border-(--ink)/20 hover:bg-(--accent)/10',
  [ButtonTypeEnum.SECONDARY_LIGHT]:
    "text-sm font-medium bg-(--bg)/40! text-(--ink)/50! hover:text-(--ink)! hover:bg-(--bg)!",
  [ButtonTypeEnum.SECONDARY]:
    "text-sm font-semibold bg-(--ink)! text-(--bg)! hover:bg-(--accent)!",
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
