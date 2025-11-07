/**
 * API Client configuration for BCloud Landing Page
 * Connects to backend NestJS server
 */

import axios, { AxiosInstance, AxiosError } from "axios";

// Base URL del backend
const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

/**
 * Axios instance configurada para el backend
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000, // 10 segundos
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Request interceptor - logging en desarrollo
 */
apiClient.interceptors.request.use(
  (config) => {
    if (process.env.NODE_ENV === "development") {
      console.log(
        `🚀 [API Request] ${config.method?.toUpperCase()} ${config.url}`,
        config.data
      );
    }
    return config;
  },
  (error) => {
    console.error("❌ [API Request Error]", error);
    return Promise.reject(error);
  }
);

/**
 * Response interceptor - manejo de errores
 */
apiClient.interceptors.response.use(
  (response) => {
    if (process.env.NODE_ENV === "development") {
      console.log(
        `✅ [API Response ${response.status}] ${response.config.url}`,
        response.data
      );
    }
    return response;
  },
  (error: AxiosError) => {
    if (process.env.NODE_ENV === "development") {
      console.error(
        `❌ [API Error ${error.response?.status || "Network"}]`,
        error.response?.data || error.message
      );
    }

    // Formatear error para UI
    const formattedError = {
      message: "Error en la solicitud",
      status: error.response?.status,
      data: error.response?.data,
    };

    if (error.response) {
      // Error del servidor (4xx, 5xx)
      const data = error.response.data;

      if (typeof data === "string") {
        formattedError.message = data;
      } else if (
        typeof data === "object" &&
        data !== null &&
        "message" in data &&
        typeof (data as { message?: unknown }).message === "string"
      ) {
        formattedError.message = (data as { message: string }).message;
      } else if (
        typeof data === "object" &&
        data !== null &&
        "detail" in data &&
        typeof (data as { detail?: unknown }).detail === "string"
      ) {
        formattedError.message = (data as { detail: string }).detail;
      } else {
        formattedError.message = "Error del servidor";
      }
    } else if (error.request) {
      // No se recibió respuesta
      formattedError.message = "No se pudo conectar con el servidor";
    } else {
      // Error al configurar la request
      formattedError.message = error.message;
    }

    return Promise.reject(formattedError);
  }
);

export default apiClient;
export { API_BASE_URL };
