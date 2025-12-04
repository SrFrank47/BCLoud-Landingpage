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
import {
  Loader2,
  Check,
  X,
  Eye,
  EyeOff,
  CheckCircle,
  Store,
  User,
  Mail,
  Phone,
  Lock,
  Shield,
} from "lucide-react";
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
    // Validación más estricta de email
    const emailRegex =
      /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/;

    if (!value) {
      setValidations((prev) => ({
        ...prev,
        email: { status: "idle" },
      }));
      return;
    }

    // Validar formato básico primero
    if (!emailRegex.test(value)) {
      setValidations((prev) => ({
        ...prev,
        email: { status: "invalid", message: "Formato de email inválido" },
      }));
      return;
    }

    // Validar que no tenga espacios
    if (value.includes(" ")) {
      setValidations((prev) => ({
        ...prev,
        email: {
          status: "invalid",
          message: "El email no puede contener espacios",
        },
      }));
      return;
    }

    // Validar que tenga un dominio válido
    const parts = value.split("@");
    if (parts.length !== 2 || !parts[1] || !parts[1].includes(".")) {
      setValidations((prev) => ({
        ...prev,
        email: { status: "invalid", message: "Formato de email inválido" },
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
    // Remover espacios para validación
    const cleanValue = value.replace(/\s/g, "");
    const phoneRegex = /^\+56[0-9]{9}$/;

    if (!value || !phoneRegex.test(cleanValue)) {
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
      const result = await checkPhoneAvailability(cleanValue);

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

  // Función para formatear solo los números del teléfono (sin prefijo)
  const formatPhoneNumber = (value: string): string => {
    // Solo permitir números y limitar a 8 dígitos (después del +569)
    const numbers = value.replace(/\D/g, "").slice(0, 8);
    return numbers;
  };

  // Función para formatear visualmente el número (con espacios)
  const formatPhoneDisplay = (numbers: string): string => {
    if (numbers.length === 0) return "";
    if (numbers.length <= 4) {
      return numbers;
    }
    return `${numbers.slice(0, 4)} ${numbers.slice(4)}`;
  };

  const handlePhoneChange = (value: string) => {
    // Solo formatear los números (sin el prefijo +569)
    const numbers = formatPhoneNumber(value);

    // Construir el teléfono completo con prefijo fijo para guardar
    const fullPhone = `+569${numbers}`;

    setFormData((prev) => ({ ...prev, phone: fullPhone }));

    if (debounceTimers.phone) {
      clearTimeout(debounceTimers.phone);
    }

    const timer = setTimeout(() => {
      // Validar el teléfono completo
      validatePhone(fullPhone);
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
        // Todos los registros se crean con plan freemium
        // El cambio de plan se hace desde el dashboard
        plan: "freemium",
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
      <DialogContent className="max-w-6xl w-[95vw] sm:w-full max-h-[95vh] overflow-y-auto bg-white dark:bg-gray-900 border-2 border-gray-200 dark:border-gray-700 shadow-2xl">
        <DialogHeader className="space-y-3 pb-4 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center">
              <Store className="h-6 w-6 text-white" />
            </div>
            <div>
              <DialogTitle className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Crear mi tienda en BCloud
              </DialogTitle>
              <DialogDescription className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Comienza tu camino hacia la digitalización
              </DialogDescription>
            </div>
          </div>
          <div className="bg-blue-50 dark:bg-blue-950/30 rounded-lg p-4 border border-blue-200 dark:border-blue-800">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-blue-500 dark:bg-blue-600 flex items-center justify-center flex-shrink-0 mt-0.5">
                <CheckCircle className="h-4 w-4 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-blue-900 dark:text-blue-200 mb-1">
                  Todos los registros comienzan con el plan{" "}
                  <span className="text-purple-600 dark:text-purple-400">
                    Freemium (Gratis)
                  </span>
                </p>
                <p className="text-xs text-blue-700 dark:text-blue-300">
                  Podrás cambiar a un plan superior desde el dashboard una vez
                  que actives tu cuenta.
                </p>
                {selectedPlan !== "freemium" && (
                  <p className="text-xs text-blue-600 dark:text-blue-400 font-medium mt-2">
                    💡 Te interesa el plan{" "}
                    {selectedPlan === "pro" ? "Pro" : "Business"}? Podrás
                    actualizarlo después de activar tu cuenta.
                  </p>
                )}
              </div>
            </div>
          </div>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-5 pt-5">
          {/* Error Message */}
          {error && (
            <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-800 rounded-lg p-4 text-sm text-red-600 dark:text-red-400 flex items-start gap-3">
              <X className="h-5 w-5 flex-shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          {/* Grid de dos columnas para campos principales */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Store Name */}
            <div className="space-y-2">
              <Label htmlFor="storeName" className="flex items-center gap-2">
                <Store className="h-4 w-4 text-gray-500" />
                Nombre de tu tienda <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="storeName"
                  placeholder="Ej: Botillería Don Juan"
                  value={formData.storeName}
                  onChange={(e) => handleStoreNameChange(e.target.value)}
                  className="pr-10 h-11"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  {renderValidationIcon("storeName")}
                </div>
              </div>
              {validations.storeName.message && (
                <p
                  className={`text-sm ${
                    validations.storeName.status === "valid"
                      ? "text-green-600 dark:text-green-400"
                      : "text-red-600 dark:text-red-400"
                  }`}
                >
                  {validations.storeName.message}
                </p>
              )}
            </div>

            {/* Owner Name */}
            <div className="space-y-2">
              <Label htmlFor="name" className="flex items-center gap-2">
                <User className="h-4 w-4 text-gray-500" />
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
                className="h-11"
              />
            </div>
          </div>

          {/* Grid de dos columnas para email y teléfono */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Email */}
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4 text-gray-500" />
                Email <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={formData.email}
                  onChange={(e) => handleEmailChange(e.target.value)}
                  className="pr-10 h-11"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                  {renderValidationIcon("email")}
                </div>
              </div>
              {validations.email.message && (
                <p
                  className={`text-sm ${
                    validations.email.status === "valid"
                      ? "text-green-600 dark:text-green-400"
                      : "text-red-600 dark:text-red-400"
                  }`}
                >
                  {validations.email.message}
                </p>
              )}
            </div>

            {/* Phone */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-gray-500" />
                Teléfono <span className="text-red-500">*</span>
              </Label>
              <div className="relative flex items-center">
                {/* Prefijo fijo */}
                <div className="flex items-center h-11 px-3 bg-gray-100 dark:bg-gray-800 border border-r-0 border-gray-300 dark:border-gray-600 rounded-l-md text-gray-700 dark:text-gray-300 font-medium select-none">
                  +569
                </div>
                {/* Input solo para números */}
                <div className="relative flex-1">
                  <Input
                    id="phone"
                    type="tel"
                    placeholder="1234 5678"
                    value={formatPhoneDisplay(
                      formData.phone.replace(/^\+569/, "")
                    )}
                    onChange={(e) => {
                      // Remover espacios del valor ingresado antes de procesarlo
                      const cleanValue = e.target.value.replace(/\s/g, "");
                      handlePhoneChange(cleanValue);
                    }}
                    onKeyDown={(e) => {
                      // Permitir solo números, backspace, delete, tab, arrow keys, y comandos de edición
                      const allowedKeys = [
                        "Backspace",
                        "Delete",
                        "Tab",
                        "ArrowLeft",
                        "ArrowRight",
                        "ArrowUp",
                        "ArrowDown",
                        "Home",
                        "End",
                      ];

                      // Permitir Ctrl/Cmd + A, C, V, X, etc.
                      if (e.ctrlKey || e.metaKey) {
                        return; // Permitir todos los comandos con Ctrl/Cmd
                      }

                      // Permitir números y teclas permitidas
                      if (
                        !/[0-9]/.test(e.key) &&
                        !allowedKeys.includes(e.key)
                      ) {
                        e.preventDefault();
                      }
                    }}
                    className="rounded-l-none pr-10 h-11"
                    maxLength={9} // 8 dígitos + 1 espacio
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    {renderValidationIcon("phone")}
                  </div>
                </div>
              </div>
              {validations.phone.message && (
                <p
                  className={`text-sm ${
                    validations.phone.status === "valid"
                      ? "text-green-600 dark:text-green-400"
                      : "text-red-600 dark:text-red-400"
                  }`}
                >
                  {validations.phone.message}
                </p>
              )}
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Ingresa solo los 8 dígitos de tu número
              </p>
            </div>
          </div>

          {/* Grid de dos columnas para contraseñas */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Password */}
            <div className="space-y-2">
              <Label htmlFor="password" className="flex items-center gap-2">
                <Lock className="h-4 w-4 text-gray-500" />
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
                  className="pr-10 h-11"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
              </div>
              {formData.password && (
                <div className="space-y-1 text-xs mt-2 bg-gray-50 dark:bg-gray-800/50 rounded-lg p-2.5">
                  <div className="flex items-center gap-2">
                    {formData.password.length >= 8 ? (
                      <Check className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
                    ) : (
                      <X className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
                    )}
                    <span
                      className={
                        formData.password.length >= 8
                          ? "text-green-600 dark:text-green-400"
                          : "text-gray-500 dark:text-gray-400"
                      }
                    >
                      Mínimo 8 caracteres
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {/[A-Z]/.test(formData.password) ? (
                      <Check className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
                    ) : (
                      <X className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
                    )}
                    <span
                      className={
                        /[A-Z]/.test(formData.password)
                          ? "text-green-600 dark:text-green-400"
                          : "text-gray-500 dark:text-gray-400"
                      }
                    >
                      Al menos una mayúscula
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {/[a-z]/.test(formData.password) ? (
                      <Check className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
                    ) : (
                      <X className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
                    )}
                    <span
                      className={
                        /[a-z]/.test(formData.password)
                          ? "text-green-600 dark:text-green-400"
                          : "text-gray-500 dark:text-gray-400"
                      }
                    >
                      Al menos una minúscula
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    {/\d/.test(formData.password) ? (
                      <Check className="h-3.5 w-3.5 text-green-600 dark:text-green-400" />
                    ) : (
                      <X className="h-3.5 w-3.5 text-red-600 dark:text-red-400" />
                    )}
                    <span
                      className={
                        /\d/.test(formData.password)
                          ? "text-green-600 dark:text-green-400"
                          : "text-gray-500 dark:text-gray-400"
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
              <Label
                htmlFor="confirmPassword"
                className="flex items-center gap-2"
              >
                <Shield className="h-4 w-4 text-gray-500" />
                Confirmar contraseña <span className="text-red-500">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Repite tu contraseña"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  className="pr-10 h-11"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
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
                  <p className="text-sm text-red-600 dark:text-red-400">
                    Las contraseñas no coinciden
                  </p>
                )}
            </div>
          </div>

          {/* Terms and Conditions */}
          <div className="flex items-start space-x-3 bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
            <Checkbox
              id="terms"
              checked={formData.acceptTerms}
              onCheckedChange={(checked) =>
                setFormData({ ...formData, acceptTerms: checked === true })
              }
              className="mt-0.5"
            />
            <Label
              htmlFor="terms"
              className="text-sm leading-relaxed cursor-pointer flex-1"
            >
              Acepto los{" "}
              <a
                href="/terminos"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                términos y condiciones
              </a>{" "}
              y la{" "}
              <a
                href="/privacidad"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                política de privacidad
              </a>
            </Label>
          </div>

          {/* hCaptcha */}
          <div className="flex justify-center bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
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
          <div className="space-y-3">
            <Button
              type="submit"
              className="w-full h-12 text-base font-semibold bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white shadow-lg hover:shadow-xl transition-all"
              disabled={!canSubmit() || isSubmitting || isSuccess}
            >
              {isSuccess ? (
                <>
                  <CheckCircle className="mr-2 h-5 w-5" />
                  ¡Registro exitoso!
                </>
              ) : isSubmitting ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Creando cuenta...
                </>
              ) : (
                <>
                  <Store className="mr-2 h-5 w-5" />
                  Crear mi tienda gratis
                </>
              )}
            </Button>
            <p className="text-xs text-center text-gray-500 dark:text-gray-400">
              Al registrarte, recibirás un email de confirmación
            </p>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
