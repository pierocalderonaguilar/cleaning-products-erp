import { MOCK_PRODUCTS } from "@/mocks/products.mock";
import type { Product } from "@/mocks/products.mock";
import type { ApiResponse } from "@/types/api.types";

const sleep = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

export const productsService = {
  getAll: async (): Promise<ApiResponse<Product[]>> => {
    await sleep();
    return {
      data: MOCK_PRODUCTS,
      success: true,
      meta: {
        pagination: {
          currentPage: 1,
          totalPages: 1,
          pageSize: 10,
          totalItems: MOCK_PRODUCTS.length
        }
      }
    };
  },
  
  getById: async (id: string): Promise<ApiResponse<Product | null>> => {
    await sleep();
    const product = MOCK_PRODUCTS.find(p => p.id === id);
    return {
      data: product || null,
      success: !!product,
    };
  }
};
