import { useQuery } from "@tanstack/react-query";
import { storesService } from "@/services/api/storesService";
import type { StoreListParams } from "@/types/stores";

export const storesKeys = {
  all: ["stores"] as const,
  list: (params: StoreListParams) => [...storesKeys.all, "list", params] as const,
  detail: (storeId: string) => [...storesKeys.all, "detail", storeId] as const,
};

export function useStoresList(params: StoreListParams) {
  return useQuery({
    queryKey: storesKeys.list(params),
    queryFn: () => storesService.list(params),
  });
}
