import { axiosParcours } from "@config/utils/axios.config";
import { Endpoints } from "@config/constants/Endpoints";
import type { CategoryType } from "@config/models/Category.model";

export const recupererListeCategories = async (): Promise<CategoryType[]> => {
  const response = await axiosParcours.get<CategoryType[]>(
    Endpoints.category.recupererListeCategories(),
  );
  return response.data;
};
