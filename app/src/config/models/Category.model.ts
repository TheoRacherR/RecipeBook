import { TypeCategoryEnum } from '@config/enums/TypeCategory.enum';

export interface CategoryType {
  id: string;
  nom: string;
  type: TypeCategoryEnum;
}
