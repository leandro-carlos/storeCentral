import { useMutation, useQueryClient } from "@tanstack/react-query";
import { storesService } from "@/services/api/storesService";
import type { UpsertStoreRequest } from "@/types/stores";
import { storesKeys } from "./useStoresList";

interface Options {
  storeId?: string;
}

export function useUpsertStore(options: Options = {}) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpsertStoreRequest) => {
      if (options.storeId) {
        return storesService.update(options.storeId, payload);
      }

      return storesService.create(payload);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: storesKeys.all });
      if (options.storeId) {
        void queryClient.invalidateQueries({
          queryKey: storesKeys.detail(options.storeId),
        });
      }
    },
  });
}
