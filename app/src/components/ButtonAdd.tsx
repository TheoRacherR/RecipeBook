import { Button } from '@components/Button'
import { ButtonShapeEnum, ButtonTypeEnum } from '@enums/Button.enum'

export const ButtonAdd = () => {
  return (
    <Button
      type={ButtonTypeEnum.SECONDARY_LIGHT}
      shape={ButtonShapeEnum.SQUARE}
      className="size-8!">
      <svg
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        stroke-width="2.2"
      >
        <path d="M12 5v14M5 12h14" />
      </svg>
    </Button>
  )
}
