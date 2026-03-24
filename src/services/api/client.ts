import axios from "axios";
import { router } from "expo-router";
import { env } from "@/utils/env";
import { getAccessToken, handleUnauthorized } from "./sessionBridge";

export const apiClient = axios.create({
  baseURL: "http://192.168.1.3:3000",
  timeout: 15_000,
});

apiClient.interceptors.request.use((config) => {
  const token = getAccessToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await handleUnauthorized();
      router.replace("/login");
    }

    return Promise.reject(error);
  },
);
