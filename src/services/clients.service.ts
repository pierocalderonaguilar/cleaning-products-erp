import { MOCK_CLIENTS } from "@/mocks/clients.mock";
import type { Client } from "@/mocks/clients.mock";
import type { ApiResponse } from "@/types/api.types";

const sleep = (ms = 500) => new Promise(resolve => setTimeout(resolve, ms));

export const clientsService = {
  getAll: async (): Promise<ApiResponse<Client[]>> => {
    await sleep();
    return {
      data: MOCK_CLIENTS,
      success: true,
      meta: {
        pagination: {
          currentPage: 1,
          totalPages: 1,
          pageSize: 10,
          totalItems: MOCK_CLIENTS.length
        }
      }
    };
  },
  
  getById: async (id: string): Promise<ApiResponse<Client | null>> => {
    await sleep();
    const client = MOCK_CLIENTS.find(c => c.id === id);
    return {
      data: client || null,
      success: !!client,
    };
  }
};
