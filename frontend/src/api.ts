/**
 * Thin API client for the expense admin tool.
 * Keeps HTTP calls separate from UI components.
 */
import axios from "axios";

// Shared axios instance for local API calls.
export const api = axios.create({
  baseURL: "http://127.0.0.1:8000",
});

export interface ExpenseCategory {
  id: number;
  name: string;
  is_active: boolean;
}

export interface ExpenseCode {
  id: number;
  category: number;
  code: string;
  description: string;
  is_active: boolean;
}

export async function getCategories(): Promise<ExpenseCategory[]> {
  const response = await api.get("/categories");
  return response.data;
}

export async function createCategory(payload: {
  name: string;
  is_active: boolean;
}): Promise<ExpenseCategory> {
  const response = await api.post("/categories", payload);
  return response.data;
}

export async function updateCategory(
  id: number,
  payload: { name: string; is_active: boolean },
): Promise<ExpenseCategory> {
  const response = await api.put(`/categories/${id}`, payload);
  return response.data;
}

export async function getCodes(categoryId: number): Promise<ExpenseCode[]> {
  const response = await api.get(`/categories/${categoryId}/codes`);
  return response.data;
}

export async function createCode(
  categoryId: number,
  payload: { code: string; description: string; is_active: boolean },
): Promise<ExpenseCode> {
  const response = await api.post(`/categories/${categoryId}/codes`, payload);
  return response.data;
}

export async function updateCode(
  id: number,
  payload: { code: string; description: string; is_active: boolean },
): Promise<ExpenseCode> {
  const response = await api.put(`/codes/${id}`, payload);
  return response.data;
}
