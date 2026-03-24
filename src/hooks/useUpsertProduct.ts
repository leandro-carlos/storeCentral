import { useMutation, useQueryClient } from "@tanstack/react-query";
import { productsService } from "@/services/api/productsService";
import type { UpsertProductRequest } from "@/types/products";
import { productsKeys } from "./useProductsList";
import { storesKeys } from "./useStoresList";

interface Options {
  storeId: string;
  productId?: string;
}

export function useUpsertProduct({ storeId, productId }: Options) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpsertProductRequest) => {
      if (productId) {
        return productsService.update(storeId, productId, payload);
      }

      return productsService.create(storeId, payload);
    },
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: productsKeys.all(storeId) });
      void queryClient.invalidateQueries({ queryKey: storesKeys.all });
    },
  });
}
