import axios from "axios";
import type { ApiErrorResponse, AppError } from "@/types/api";

function normalizeMessage(message: string | string[] | undefined) {
  if (!message) {
    return "Nao foi possivel concluir a solicitacao.";
  }

  return Array.isArray(message) ? message.join("\n") : message;
}

export function getApiErrorMessage(error: unknown) {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    if (!error.response) {
      return "Falha de rede. Verifique a conexao com a API.";
    }

    return normalizeMessage(error.response.data?.message);
  }

  if (error instanceof Error) {
    return error.message;
  }

  return "Ocorreu um erro inesperado.";
}

export function toAppError(error: unknown): AppError {
  if (axios.isAxiosError<ApiErrorResponse>(error)) {
    return {
      statusCode: error.response?.status,
      message: getApiErrorMessage(error),
      raw: error,
    };
  }

  return {
    message: getApiErrorMessage(error),
    raw: error,
  };
}
