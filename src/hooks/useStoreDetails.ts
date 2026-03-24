import { useQuery } from "@tanstack/react-query";
import { storesService } from "@/services/api/storesService";
import { storesKeys } from "./useStoresList";

export function useStoreDetails(storeId: string) {
  return useQuery({
    queryKey: storesKeys.detail(storeId),
    queryFn: () => storesService.getById(storeId),
    enabled: Boolean(storeId),
  });
}
