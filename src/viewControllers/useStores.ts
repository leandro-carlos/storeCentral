import { instance } from "@/service/instance";
import { ResponseGetAllStores } from "@/types/stores.type";
import { useQuery } from "@tanstack/react-query";

export default function useStores() {
  const handleGetAllStores = useQuery({
    queryKey: ["allStores"],
    queryFn: async () => {
      const response = await instance.get<ResponseGetAllStores>(
        "/stores?search=Loja&page=1&limit=10",
      );
      return response?.data;
    },
  });

  return { handleGetAllStores };
}
