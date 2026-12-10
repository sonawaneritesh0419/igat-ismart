import type { MenuItem } from "@/shared/types";
import { apiClient } from "./apiClient";
import { ENDPOINTS } from "./apiEndpoints";

// Fetches the sidebar menu from the server.
// In mock mode, menu data comes from mockData.ts.
// The real API will return data in the same format.

export async function fetchMenu(): Promise<MenuItem[]> {
  const response = await apiClient.get<MenuItem[]>(ENDPOINTS.menu, { silent: true });
  return response.data ?? [];
}
