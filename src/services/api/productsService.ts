import type { ApiSuccessResponse, PaginatedData } from "@/types/api";
import type { Product, ProductListParams, UpsertProductRequest } from "@/types/products";
import { removeEmptyParams } from "@/utils/query";
import { apiClient } from "./client";

export const productsService = {
  async list(storeId: string, params: ProductListParams) {
    const response = await apiClient.get<ApiSuccessResponse<PaginatedData<Product>>>(
      `/stores/${storeId}/products`,
      {
        params: removeEmptyParams(params),
      },
    );

    return response.data.data;
  },
  async getById(storeId: string, productId: string) {
    const response = await apiClient.get<ApiSuccessResponse<Product>>(
      `/stores/${storeId}/products/${productId}`,
    );
    return response.data.data;
  },
  async create(storeId: string, payload: UpsertProductRequest) {
    const response = await apiClient.post<ApiSuccessResponse<Product>>(
      `/stores/${storeId}/products`,
      payload,
    );
    return response.data.data;
  },
  async update(storeId: string, productId: string, payload: UpsertProductRequest) {
    const response = await apiClient.patch<ApiSuccessResponse<Product>>(
      `/stores/${storeId}/products/${productId}`,
      payload,
    );
    return response.data.data;
  },
  async remove(storeId: string, productId: string) {
    await apiClient.delete(`/stores/${storeId}/products/${productId}`);
  },
};
