import { Button } from '@components/Button'
import { ButtonShapeEnum, ButtonTypeEnum } from '@enums/Button.enum'
import { SvgAdd } from '@components/SvgAdd'

interface ButtonAddProps {
  nativeOptions?: React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  >;
  active?: boolean;
  disabled?: boolean;
}

export const ButtonAdd = ({ nativeOptions, active, disabled }: ButtonAddProps) => {
  return (
    <Button
      nativeOptions={nativeOptions}
      type={active ? ButtonTypeEnum.SECONDARY : ButtonTypeEnum.SECONDARY_LIGHT}
      shape={ButtonShapeEnum.SQUARE}
      className="size-8! min-w-8!"
      disabled={disabled}
    >
      <SvgAdd />
    </Button>
  )
}
