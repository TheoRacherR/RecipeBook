import { QueryKeys } from "@config/constants/QueryKeys";
import type { ReturnMessageType } from "@config/models/shared.model";
import { createAppAsyncThunk } from "@config/store/createAppAsyncThunk";
import { CustomError } from "@config/utils/customError";
import { queryClient } from "@config/utils/queryClient";
import type { AxiosError } from "axios";
import { supprimerUneEtape as supprimerUneEtapeService } from "@config/services/step.service";

export const supprimerUneEtapeThunk = createAppAsyncThunk<
  ReturnMessageType,
  string
>("step/supprimerUneEtape", async (id, { rejectWithValue }) => {
  try {
    return await queryClient.query({
      queryKey: [QueryKeys.supprimerUneEtape],
      queryFn: () => supprimerUneEtapeService(id),
    });
  } catch (err) {
    return rejectWithValue(CustomError.fromError(err as AxiosError));
  }
});
