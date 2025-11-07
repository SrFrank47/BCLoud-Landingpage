/**
 * Tenant Registration API Service
 * Handles tenant creation and validation from landing page
 */

import apiClient from "./client";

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
 */
export const registerTenant = async (
  data: RegisterTenantRequest
): Promise<RegisterTenantResponse> => {
  const response = await apiClient.post<RegisterTenantResponse>(
    "/v1/tenants/register",
    data
  );
  return response.data;
};

/**
 * Check subdomain availability
 */
export const checkSubdomainAvailability = async (
  subdomain: string
): Promise<CheckAvailabilityResponse> => {
  const response = await apiClient.get<CheckAvailabilityResponse>(
    `/tenants/check-subdomain/${encodeURIComponent(subdomain)}`
  );
  return response.data;
};

/**
 * Check email availability
 */
export const checkEmailAvailability = async (
  email: string
): Promise<CheckAvailabilityResponse> => {
  const response = await apiClient.get<CheckAvailabilityResponse>(
    `/tenants/check-email/${encodeURIComponent(email)}`
  );
  return response.data;
};

/**
 * Check phone availability
 */
export const checkPhoneAvailability = async (
  phone: string
): Promise<CheckAvailabilityResponse> => {
  const response = await apiClient.get<CheckAvailabilityResponse>(
    `/tenants/check-phone/${encodeURIComponent(phone)}`
  );
  return response.data;
};

/**
 * Check business RUT availability
 */
export const checkBusinessRutAvailability = async (
  rut: string
): Promise<CheckAvailabilityResponse> => {
  const response = await apiClient.get<CheckAvailabilityResponse>(
    `/tenants/check-business-rut/${encodeURIComponent(rut)}`
  );
  return response.data;
};

/**
 * Resend activation email
 */
export const resendActivationEmail = async (
  email: string
): Promise<{ message: string }> => {
  const response = await apiClient.post<{ message: string }>(
    "/v1/tenants/resend-activation",
    {
      email,
    }
  );
  return response.data;
};
