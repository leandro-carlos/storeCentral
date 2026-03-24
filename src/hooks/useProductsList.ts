import { useQuery } from "@tanstack/react-query";
import { productsService } from "@/services/api/productsService";
import type { ProductListParams } from "@/types/products";

export const productsKeys = {
  all: (storeId: string) => ["stores", storeId, "products"] as const,
  list: (storeId: string, params: ProductListParams) =>
    [...productsKeys.all(storeId), "list", params] as const,
  detail: (storeId: string, productId: string) =>
    [...productsKeys.all(storeId), "detail", productId] as const,
};

export function useProductsList(storeId: string, params: ProductListParams) {
  return useQuery({
    queryKey: productsKeys.list(storeId, params),
    queryFn: () => productsService.list(storeId, params),
    enabled: Boolean(storeId),
  });
}
