import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productsService } from "@/services/api/productsService";
import { productsKeys } from "./useProductsList";
import { storesKeys } from "./useStoresList";

export function useDeleteProduct(storeId: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (productId: string) => productsService.remove(storeId, productId),
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: productsKeys.all(storeId) });
      void queryClient.invalidateQueries({ queryKey: storesKeys.all });
    },
  });
}
