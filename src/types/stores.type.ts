export interface ResponseGetAllStores {
  success: boolean;
  data: Data;
  timestamp: string;
}

export interface Data {
  items: Item[];
  meta: Meta;
}

export interface Item {
  id: string;
  name: string;
  address: string;
  productsCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface Meta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
