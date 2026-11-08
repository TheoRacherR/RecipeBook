import { ButtonShapeEnum, ButtonTypeEnum } from "@enums/Button.enum";
import { Button } from "@components/Button";
import { SvgDelete } from "@components/SvgDelete";

interface ButtonDeleteProps {
  nativeOptions?: React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  >;
  active?: boolean;
  disabled?: boolean;
}

export const ButtonDelete = ({ nativeOptions, active, disabled }: ButtonDeleteProps) => {
  return (
    <Button
      nativeOptions={nativeOptions}
      type={active ? ButtonTypeEnum.SECONDARY : ButtonTypeEnum.SECONDARY_LIGHT}
      shape={ButtonShapeEnum.SQUARE}
      className="size-8! min-w-8!"
      disabled={disabled}
    >
      <SvgDelete />
    </Button>
  );
};
