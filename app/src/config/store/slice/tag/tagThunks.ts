import { QueryKeys } from "@config/constants/QueryKeys";
import type { ReturnMessageType } from "@config/models/shared.model";
import { supprimerUnTag as supprimerUnTagService } from "@config/services/tag.service";
import { createAppAsyncThunk } from "@config/store/createAppAsyncThunk";
import { CustomError } from "@config/utils/customError";
import { queryClient } from "@config/utils/queryClient";
import type { AxiosError } from "axios";

export const supprimerUnTagThunk = createAppAsyncThunk<
  ReturnMessageType,
  string
>("tag/supprimerUnTag", async (id, { rejectWithValue }) => {
  try {
    return await queryClient.query({
      queryKey: [QueryKeys.supprimerUnTag],
      queryFn: () => supprimerUnTagService(id),
    });
  } catch (err) {
    return rejectWithValue(CustomError.fromError(err as AxiosError));
  }
});
