/**
 * API Client configuration for BCloud Landing Page
 * Connects to backend NestJS server
 */

import axios, { AxiosInstance, AxiosError } from "axios";

// Base URL del backend (sin /v1/ porque se agrega en cada endpoint)
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

// Agregar /v1/ para las rutas versionadas del backend
const API_VERSION = "/v1";

console.log("🚀 API Base URL:", API_BASE_URL + API_VERSION); // Debug en desarrollo

/**
 * Axios instance configurada para el backend (rutas versionadas /v1/)
 */
const apiClient: AxiosInstance = axios.create({
  baseURL: `${API_BASE_URL}${API_VERSION}`,
  timeout: 10000, // 10 segundos
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Axios instance para rutas sin versionar (ej: onboarding checks)
 */
const apiClientBase: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Request interceptor - logging en desarrollo
 */
const requestInterceptor = (
  config: import("axios").InternalAxiosRequestConfig
) => {
  if (process.env.NODE_ENV === "development") {
    console.log(
      `🚀 [API Request] ${config.method?.toUpperCase()} ${config.url}`,
      config.data
    );
  }
  return config;
};

const requestErrorInterceptor = (error: Error) => {
  console.error("❌ [API Request Error]", error);
  return Promise.reject(error);
};

apiClient.interceptors.request.use(requestInterceptor, requestErrorInterceptor);
apiClientBase.interceptors.request.use(
  requestInterceptor,
  requestErrorInterceptor
);

/**
 * Response interceptor - manejo de errores
 */
const responseInterceptor = (response: import("axios").AxiosResponse) => {
  if (process.env.NODE_ENV === "development") {
    console.log(
      `✅ [API Response ${response.status}] ${response.config.url}`,
      response.data
    );
  }
  return response;
};

const responseErrorInterceptor = (error: AxiosError) => {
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
};

apiClient.interceptors.response.use(
  responseInterceptor,
  responseErrorInterceptor
);
apiClientBase.interceptors.response.use(
  responseInterceptor,
  responseErrorInterceptor
);

export default apiClient;
export { API_BASE_URL, API_VERSION, apiClientBase };
