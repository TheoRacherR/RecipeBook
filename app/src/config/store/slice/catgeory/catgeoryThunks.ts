import { QueryKeys } from "@config/constants/QueryKeys";
import type { CategoryType } from "@config/models/Category.model";
import { recupererListeCategories as recupererListeCategoriesService } from "@config/services/category.service";
import { createAppAsyncThunk } from "@config/store/createAppAsyncThunk";
import { CustomError } from "@config/utils/customError";
import { queryClient } from "@config/utils/queryClient";
import type { AxiosError } from "axios";

export const recupererListeCategoriesThunk = createAppAsyncThunk<
  CategoryType[]
>("category/recupererListeCategories", async (_, { rejectWithValue }) => {
  try {
    return await queryClient.query({
      queryKey: [QueryKeys.recupererListeCategories],
      queryFn: () => recupererListeCategoriesService(),
    });
  } catch (err) {
    return rejectWithValue(CustomError.fromError(err as AxiosError));
  }
});
