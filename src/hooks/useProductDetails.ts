import { useQuery } from "@tanstack/react-query";
import { productsService } from "@/services/api/productsService";
import { productsKeys } from "./useProductsList";

export function useProductDetails(storeId: string, productId: string) {
  return useQuery({
    queryKey: productsKeys.detail(storeId, productId),
    queryFn: () => productsService.getById(storeId, productId),
    enabled: Boolean(storeId && productId),
  });
}
