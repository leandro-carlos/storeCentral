import { useMutation, useQueryClient } from "@tanstack/react-query";
import { storesService } from "@/services/api/storesService";
import { storesKeys } from "./useStoresList";

export function useDeleteStore() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: storesService.remove,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: storesKeys.all });
    },
  });
}
