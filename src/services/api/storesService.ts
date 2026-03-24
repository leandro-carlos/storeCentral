import type { ApiSuccessResponse, PaginatedData } from "@/types/api";
import type { Store, StoreListParams, UpsertStoreRequest } from "@/types/stores";
import { removeEmptyParams } from "@/utils/query";
import { apiClient } from "./client";

export const storesService = {
  async list(params: StoreListParams) {
    const response = await apiClient.get<ApiSuccessResponse<PaginatedData<Store>>>(
      "/stores",
      {
        params: removeEmptyParams(params),
      },
    );

    return response.data.data;
  },
  async getById(storeId: string) {
    const response = await apiClient.get<ApiSuccessResponse<Store>>(`/stores/${storeId}`);
    return response.data.data;
  },
  async create(payload: UpsertStoreRequest) {
    const response = await apiClient.post<ApiSuccessResponse<Store>>("/stores", payload);
    return response.data.data;
  },
  async update(storeId: string, payload: UpsertStoreRequest) {
    const response = await apiClient.patch<ApiSuccessResponse<Store>>(
      `/stores/${storeId}`,
      payload,
    );
    return response.data.data;
  },
  async remove(storeId: string) {
    await apiClient.delete(`/stores/${storeId}`);
  },
};
