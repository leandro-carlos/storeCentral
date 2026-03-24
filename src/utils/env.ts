const rawBaseUrl = process.env.EXPO_PUBLIC_API_BASE_URL?.trim();

export const env = {
  apiBaseUrl: rawBaseUrl ?? "http://localhost:3000",
};
