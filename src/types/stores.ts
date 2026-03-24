import type { ApiListQueryParams } from "./api";

export interface Store {
  id: string;
  name: string;
  address: string;
  productsCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface StoreListParams extends ApiListQueryParams {
  search?: string;
  address?: string;
}

export interface UpsertStoreRequest {
  name: string;
  address: string;
}
