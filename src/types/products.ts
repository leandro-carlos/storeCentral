import type { ApiListQueryParams } from "./api";

export interface Product {
  id: string;
  name: string;
  category: string;
  priceInCents: number;
  createdAt: string;
  updatedAt: string;
}

export interface ProductListParams extends ApiListQueryParams {
  search?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
}

export interface UpsertProductRequest {
  name: string;
  category: string;
  priceInCents: number;
}
