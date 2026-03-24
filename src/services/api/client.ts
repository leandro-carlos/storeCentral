import axios from "axios";
import { router } from "expo-router";
import { env } from "@/utils/env";
import { useAuthStore } from "@/store/authStore";

export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 15_000,
});

apiClient.interceptors.request.use((config) => {
  const token = useAuthStore.getState().token;

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await useAuthStore.getState().clearSession();
      router.replace("/login");
    }

    return Promise.reject(error);
  },
);
