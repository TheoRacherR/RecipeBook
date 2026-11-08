import { ButtonTypeEnum } from "@enums/Button.enum";

export const BadgeStyleType: Record<string, string> = {
    [ButtonTypeEnum.NORMAL]:
      `text-sm font-semibold bg-(--accent)/10! text-(--accent)!`,
    [ButtonTypeEnum.NORMAL_SELECTED]:
      `text-sm font-semibold bg-(--accent)/10! text-(--accent)!`,
    [ButtonTypeEnum.NORMAL_SEMI]:
      `text-sm font-semibold border border-(--ink)/20`,
    [ButtonTypeEnum.SECONDARY_LIGHT]:
      `text-sm font-medium bg-(--bg)/40! text-(--ink)/50!`,
    [ButtonTypeEnum.SECONDARY]:
      `text-sm font-semibold bg-(--ink)! text-(--bg)!`,
};

