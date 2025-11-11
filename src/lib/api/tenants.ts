/**
 * Tenant Registration API Service
 * Handles tenant creation and validation from landing page
 */

import apiClient, { apiClientBase, API_BASE_URL } from "./client";
import axios from "axios";

// ============================================================================
// Types
// ============================================================================

export interface RegisterTenantRequest {
  name: string;
  email: string;
  phone: string;
  storeName: string;
  password: string;
  plan?: "freemium" | "pro" | "business";
  captchaToken: string;
}

export interface RegisterTenantResponse {
  success: boolean;
  message: string;
  tenant_id: string;
  email: string;
  slug: string;
}

export interface CheckAvailabilityResponse {
  available: boolean;
  message?: string;
}

// ============================================================================
// API Functions
// ============================================================================

/**
 * Register a new tenant
 * Usa ruta versionada: POST /v1/tenants/register
 */
export const registerTenant = async (
  data: RegisterTenantRequest
): Promise<RegisterTenantResponse> => {
  const response = await apiClient.post<RegisterTenantResponse>(
    "/tenants/register",
    data
  );
  return response.data;
};

/**
 * Check subdomain availability
 * Usa ruta sin versionar: GET /tenants/check-subdomain/:subdomain
 */
export const checkSubdomainAvailability = async (
  subdomain: string
): Promise<CheckAvailabilityResponse> => {
  const response = await apiClientBase.get<CheckAvailabilityResponse>(
    `/tenants/check-subdomain/${encodeURIComponent(subdomain)}`
  );
  return response.data;
};

/**
 * Check email availability
 * Usa ruta sin versionar: GET /tenants/check-email/:email
 */
export const checkEmailAvailability = async (
  email: string
): Promise<CheckAvailabilityResponse> => {
  const response = await apiClientBase.get<CheckAvailabilityResponse>(
    `/tenants/check-email/${encodeURIComponent(email)}`
  );
  return response.data;
};

/**
 * Check phone availability
 * Usa ruta sin versionar: GET /tenants/check-phone/:phone
 */
export const checkPhoneAvailability = async (
  phone: string
): Promise<CheckAvailabilityResponse> => {
  const response = await apiClientBase.get<CheckAvailabilityResponse>(
    `/tenants/check-phone/${encodeURIComponent(phone)}`
  );
  return response.data;
};

/**
 * Check business RUT availability
 * Usa ruta sin versionar: GET /tenants/check-business-rut/:rut
 */
export const checkBusinessRutAvailability = async (
  rut: string
): Promise<CheckAvailabilityResponse> => {
  const response = await apiClientBase.get<CheckAvailabilityResponse>(
    `/tenants/check-business-rut/${encodeURIComponent(rut)}`
  );
  return response.data;
};

/**
 * Resend activation email
 * Usa ruta versionada: POST /v1/tenants/resend-activation
 */
export const resendActivationEmail = async (
  email: string
): Promise<{ message: string }> => {
  const response = await apiClient.post<{ message: string }>(
    "/tenants/resend-activation",
    {
      email,
    }
  );
  return response.data;
};
