"use client";

import React, { useState, useCallback, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  registerTenant,
  checkSubdomainAvailability,
  checkEmailAvailability,
  checkPhoneAvailability,
  type RegisterTenantRequest,
} from "@/lib/api/tenants";
import { Loader2, Check, X, Eye, EyeOff, CheckCircle } from "lucide-react";
import HCaptcha from "@hcaptcha/react-hcaptcha";

// ============================================================================
// Types
// ============================================================================

interface TenantRegistrationFormProps {
  isOpen: boolean;
  onClose: () => void;
  selectedPlan?: "freemium" | "pro" | "business";
}

type ValidationStatus = "idle" | "checking" | "valid" | "invalid";

interface FieldValidation {
  status: ValidationStatus;
  message?: string;
}

type HCaptchaInstance = InstanceType<typeof HCaptcha>;

const getErrorMessage = (error: unknown, fallback: string): string => {
  if (error instanceof Error && error.message) {
    return error.message;
  }

  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof (error as { message?: unknown }).message === "string"
  ) {
    return (error as { message: string }).message;
  }

  return fallback;
};

// ============================================================================
// Component
// ============================================================================

export default function TenantRegistrationForm({
  isOpen,
  onClose,
  selectedPlan = "freemium",
}: TenantRegistrationFormProps) {
  const router = useRouter();

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    storeName: "",
    password: "",
    confirmPassword: "",
    acceptTerms: false,
  });

  // Validation state
  const [validations, setValidations] = useState<
    Record<string, FieldValidation>
  >({
    storeName: { status: "idle" },
    email: { status: "idle" },
    phone: { status: "idle" },
  });

  // UI state
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const captchaRef = useRef<HCaptchaInstance | null>(null);

  // Debounce timers
  const [debounceTimers, setDebounceTimers] = useState<
    Record<string, NodeJS.Timeout>
  >({});

  useEffect(() => {
    if (!isOpen) {
      setCaptchaToken(null);
      captchaRef.current?.resetCaptcha();
    }
  }, [isOpen]);

  // ============================================================================
  // Validation Functions
  // ============================================================================

  const validateStoreName = useCallback(async (value: string) => {
    if (!value || value.length < 2) {
      setValidations((prev) => ({
        ...prev,
        storeName: { status: "idle" },
      }));
      return;
    }

    setValidations((prev) => ({
      ...prev,
      storeName: { status: "checking" },
    }));

    try {
      // Generate slug from store name
      const slug = value
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-z0-9\s-]/g, "")
        .trim()
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-")
        .substring(0, 50);

      const result = await checkSubdomainAvailability(slug);

      setValidations((prev) => ({
        ...prev,
        storeName: {
          status: result.available ? "valid" : "invalid",
          message: result.available
            ? `✓ Disponible: bcloud.shop/${slug}`
            : "Este nombre ya está en uso. Intenta otro.",
        },
      }));
    } catch {
      setValidations((prev) => ({
        ...prev,
        storeName: { status: "invalid", message: "Error al validar" },
      }));
    }
  }, []);

  const validateEmail = useCallback(async (value: string) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!value || !emailRegex.test(value)) {
      setValidations((prev) => ({
        ...prev,
        email: { status: "idle" },
      }));
      return;
    }

    setValidations((prev) => ({
      ...prev,
      email: { status: "checking" },
    }));

    try {
      const result = await checkEmailAvailability(value);

      setValidations((prev) => ({
        ...prev,
        email: {
          status: result.available ? "valid" : "invalid",
          message: result.available
            ? "✓ Email disponible"
            : "Este email ya está registrado",
        },
      }));
    } catch {
      setValidations((prev) => ({
        ...prev,
        email: { status: "invalid", message: "Error al validar" },
      }));
    }
  }, []);

  const validatePhone = useCallback(async (value: string) => {
    const phoneRegex = /^\+56[0-9]{9}$/;

    if (!value || !phoneRegex.test(value)) {
      setValidations((prev) => ({
        ...prev,
        phone: { status: "idle" },
      }));
      return;
    }

    setValidations((prev) => ({
      ...prev,
      phone: { status: "checking" },
    }));

    try {
      const result = await checkPhoneAvailability(value);

      setValidations((prev) => ({
        ...prev,
        phone: {
          status: result.available ? "valid" : "invalid",
          message: result.available
            ? "✓ Teléfono disponible"
            : "Este teléfono ya está registrado",
        },
      }));
    } catch {
      setValidations((prev) => ({
        ...prev,
        phone: { status: "invalid", message: "Error al validar" },
      }));
    }
  }, []);

  // ============================================================================
  // Debounced Handlers
  // ============================================================================

  const handleStoreNameChange = (value: string) => {
    setFormData((prev) => ({ ...prev, storeName: value }));

    // Clear previous timer
    if (debounceTimers.storeName) {
      clearTimeout(debounceTimers.storeName);
    }

    // Set new timer
    const timer = setTimeout(() => {
      validateStoreName(value);
    }, 500);

    setDebounceTimers((prev) => ({ ...prev, storeName: timer }));
  };

  const handleEmailChange = (value: string) => {
    setFormData((prev) => ({ ...prev, email: value }));

    if (debounceTimers.email) {
      clearTimeout(debounceTimers.email);
    }

    const timer = setTimeout(() => {
      validateEmail(value);
    }, 500);

    setDebounceTimers((prev) => ({ ...prev, email: timer }));
  };

  const handlePhoneChange = (value: string) => {
    setFormData((prev) => ({ ...prev, phone: value }));

    if (debounceTimers.phone) {
      clearTimeout(debounceTimers.phone);
    }

    const timer = setTimeout(() => {
      validatePhone(value);
    }, 800);

    setDebounceTimers((prev) => ({ ...prev, phone: timer }));
  };

  // ============================================================================
  // Form Submission
  // ============================================================================

  const isPasswordValid = (password: string): boolean => {
    // Mínimo 8 caracteres
    if (password.length < 8) return false;
    // Al menos una mayúscula
    if (!/[A-Z]/.test(password)) return false;
    // Al menos una minúscula
    if (!/[a-z]/.test(password)) return false;
    // Al menos un número
    if (!/\d/.test(password)) return false;
    return true;
  };

  const canSubmit = () => {
    return (
      formData.name.trim().length >= 3 &&
      validations.storeName.status === "valid" &&
      validations.email.status === "valid" &&
      validations.phone.status === "valid" &&
      isPasswordValid(formData.password) &&
      formData.password === formData.confirmPassword &&
      formData.acceptTerms &&
      Boolean(captchaToken)
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!canSubmit()) {
      setError("Por favor completa todos los campos correctamente");
      return;
    }

    if (!captchaToken) {
      setError("Por favor completa la verificación CAPTCHA");
      return;
    }

    setIsSubmitting(true);
    setError(null);

    try {
      const data: RegisterTenantRequest = {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        storeName: formData.storeName,
        password: formData.password,
        plan: selectedPlan,
        captchaToken,
      };

      const response = await registerTenant(data);

      console.log("✅ Registration successful:", response);

      // Show success state
      setIsSuccess(true);
      setError(null);

      // Close modal after short delay
      setTimeout(() => {
        onClose();
        setIsSuccess(false);

        // Navigate to success page
        router.push(
          `/register-success?email=${encodeURIComponent(response.email)}`
        );

        // Reset form
        setCaptchaToken(null);
        captchaRef.current?.resetCaptcha();
      }, 500);
    } catch (err: unknown) {
      console.error("Registration error:", err);
      setError(
        getErrorMessage(err, "Error al crear la cuenta. Intenta de nuevo.")
      );
      setIsSuccess(false);
      setCaptchaToken(null);
      captchaRef.current?.resetCaptcha();
    } finally {
      setIsSubmitting(false);
    }
  };

  // ============================================================================
  // Validation Icons
  // ============================================================================

  const renderValidationIcon = (field: string) => {
    const validation = validations[field];
    if (!validation) return null;

    switch (validation.status) {
      case "checking":
        return <Loader2 className="h-4 w-4 animate-spin text-blue-500" />;
      case "valid":
        return <Check className="h-4 w-4 text-green-500" />;
      case "invalid":
        return <X className="h-4 w-4 text-red-500" />;
      default:
        return null;
    }
  };

  // ============================================================================
  // Cleanup
  // ============================================================================

  useEffect(() => {
    return () => {
      Object.values(debounceTimers).forEach((timer) => clearTimeout(timer));
    };
  }, [debounceTimers]);

  // ============================================================================
  // Render
  // ============================================================================

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl max-h-[95vh] overflow-y-auto bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 shadow-2xl">
        <DialogHeader className="space-y-3 pb-4 border-b border-gray-200 dark:border-gray-700">
          <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Crear mi tienda en BCloud
          </DialogTitle>
          <DialogDescription className="text-base">
            Plan seleccionado:{" "}
            <span className="font-bold text-lg text-purple-600 dark:text-purple-400 capitalize">
              {selectedPlan === "freemium"
                ? "Gratis"
                : selectedPlan === "pro"
                ? "Pro ($29.990/mes)"
                : "Business"}
            </span>
            {selectedPlan === "pro" && (
              <span className="ml-2 text-sm text-green-600 dark:text-green-400 font-semibold">
                ✨ 30 días de prueba gratis
              </span>
            )}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 pt-4">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-md p-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {/* Store Name */}
          <div className="space-y-2">
            <Label htmlFor="storeName">
              Nombre de tu tienda <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                id="storeName"
                placeholder="Ej: Botillería Don Juan"
                value={formData.storeName}
                onChange={(e) => handleStoreNameChange(e.target.value)}
                className="pr-10"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                {renderValidationIcon("storeName")}
              </div>
            </div>
            {validations.storeName.message && (
              <p
                className={`text-sm ${
                  validations.storeName.status === "valid"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {validations.storeName.message}
              </p>
            )}
          </div>

          {/* Owner Name */}
          <div className="space-y-2">
            <Label htmlFor="name">
              Tu nombre completo <span className="text-red-500">*</span>
            </Label>
            <Input
              id="name"
              placeholder="Ej: Juan Pérez González"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              minLength={3}
            />
          </div>

          {/* Email */}
          <div className="space-y-2">
            <Label htmlFor="email">
              Email <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                id="email"
                type="email"
                placeholder="tu@email.com"
                value={formData.email}
                onChange={(e) => handleEmailChange(e.target.value)}
                className="pr-10"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                {renderValidationIcon("email")}
              </div>
            </div>
            {validations.email.message && (
              <p
                className={`text-sm ${
                  validations.email.status === "valid"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {validations.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div className="space-y-2">
            <Label htmlFor="phone">
              Teléfono <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                id="phone"
                type="tel"
                placeholder="+56912345678"
                value={formData.phone}
                onChange={(e) => handlePhoneChange(e.target.value)}
                className="pr-10"
              />
              <div className="absolute right-3 top-1/2 -translate-y-1/2">
                {renderValidationIcon("phone")}
              </div>
            </div>
            {validations.phone.message && (
              <p
                className={`text-sm ${
                  validations.phone.status === "valid"
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {validations.phone.message}
              </p>
            )}
            <p className="text-xs text-gray-500">Formato: +56912345678</p>
          </div>

          {/* Password */}
          <div className="space-y-2">
            <Label htmlFor="password">
              Contraseña <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Ej: Botilleria2024!"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {formData.password && (
              <div className="space-y-1 text-xs">
                <div className="flex items-center gap-2">
                  {formData.password.length >= 8 ? (
                    <Check className="h-3 w-3 text-green-600" />
                  ) : (
                    <X className="h-3 w-3 text-red-600" />
                  )}
                  <span
                    className={
                      formData.password.length >= 8
                        ? "text-green-600"
                        : "text-gray-500"
                    }
                  >
                    Mínimo 8 caracteres
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {/[A-Z]/.test(formData.password) ? (
                    <Check className="h-3 w-3 text-green-600" />
                  ) : (
                    <X className="h-3 w-3 text-red-600" />
                  )}
                  <span
                    className={
                      /[A-Z]/.test(formData.password)
                        ? "text-green-600"
                        : "text-gray-500"
                    }
                  >
                    Al menos una mayúscula
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {/[a-z]/.test(formData.password) ? (
                    <Check className="h-3 w-3 text-green-600" />
                  ) : (
                    <X className="h-3 w-3 text-red-600" />
                  )}
                  <span
                    className={
                      /[a-z]/.test(formData.password)
                        ? "text-green-600"
                        : "text-gray-500"
                    }
                  >
                    Al menos una minúscula
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  {/\d/.test(formData.password) ? (
                    <Check className="h-3 w-3 text-green-600" />
                  ) : (
                    <X className="h-3 w-3 text-red-600" />
                  )}
                  <span
                    className={
                      /\d/.test(formData.password)
                        ? "text-green-600"
                        : "text-gray-500"
                    }
                  >
                    Al menos un número
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div className="space-y-2">
            <Label htmlFor="confirmPassword">
              Confirmar contraseña <span className="text-red-500">*</span>
            </Label>
            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirmPassword ? "text" : "password"}
                placeholder="Repite tu contraseña"
                value={formData.confirmPassword}
                onChange={(e) =>
                  setFormData({ ...formData, confirmPassword: e.target.value })
                }
                className="pr-10"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {formData.confirmPassword &&
              formData.password !== formData.confirmPassword && (
                <p className="text-sm text-red-600">
                  Las contraseñas no coinciden
                </p>
              )}
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-start space-x-2">
            <Checkbox
              id="terms"
              checked={formData.acceptTerms}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, acceptTerms: checked === true })
              }
            />
            <Label
              htmlFor="terms"
              className="text-sm leading-tight cursor-pointer"
            >
              Acepto los{" "}
              <a
                href="/terminos"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                términos y condiciones
              </a>{" "}
              y la{" "}
              <a
                href="/privacidad"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                política de privacidad
              </a>
            </Label>
          </div>

          {/* hCaptcha */}
          <div className="mt-4 flex justify-center">
            <HCaptcha
              ref={captchaRef}
              sitekey={
                process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY ?? "your-site-key"
              }
              onVerify={(token) => setCaptchaToken(token)}
              onExpire={() => setCaptchaToken(null)}
              onError={() => setCaptchaToken(null)}
            />
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            className="w-full"
            disabled={!canSubmit() || isSubmitting || isSuccess}
          >
            {isSuccess ? (
              <>
                <CheckCircle className="mr-2 h-4 w-4" />
                ¡Registro exitoso!
              </>
            ) : isSubmitting ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Creando cuenta...
              </>
            ) : (
              "Crear mi tienda gratis"
            )}
          </Button>

          <p className="text-xs text-center text-gray-500">
            Al registrarte, recibirás un email de confirmación
          </p>
        </form>
      </DialogContent>
    </Dialog>
  );
}
