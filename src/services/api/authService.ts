import type {
  AuthUser,
  LoginPayload,
  LoginRequest,
  RegisterRequest,
} from "@/types/auth";
import type { ApiSuccessResponse } from "@/types/api";
import { apiClient } from "./client";

export const authService = {
  async register(payload: RegisterRequest) {
    const response = await apiClient.post<ApiSuccessResponse<unknown>>(
      "/auth/register",
      payload,
    );

    return response.data;
  },
  async login(payload: LoginRequest) {
    const response = await apiClient.post<ApiSuccessResponse<LoginPayload>>(
      "/auth/login",
      payload,
    );

    return response.data.data;
  },
  async me() {
    const response = await apiClient.get<ApiSuccessResponse<AuthUser>>("/auth/me");
    return response.data.data;
  },
};
