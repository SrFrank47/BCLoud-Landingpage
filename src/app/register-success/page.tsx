"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Mail, CheckCircle, ArrowLeft, RefreshCw } from "lucide-react";
import Link from "next/link";
import { resendActivationEmail } from "@/lib/api/tenants";

function RegisterSuccessContent() {
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";
  const [isResending, setIsResending] = useState(false);
  const [resendMessage, setResendMessage] = useState<string | null>(null);

  const handleResendEmail = async () => {
    setIsResending(true);
    setResendMessage(null);

    try {
      await resendActivationEmail(email);
      setResendMessage(
        "✓ Email reenviado exitosamente. Revisa tu bandeja de entrada."
      );
    } catch (error: unknown) {
      const fallback = "Error al reenviar el email. Intenta de nuevo.";
      if (error instanceof Error && error.message) {
        setResendMessage(error.message);
      } else if (
        typeof error === "object" &&
        error !== null &&
        "message" in error &&
        typeof (error as { message: unknown }).message === "string"
      ) {
        setResendMessage((error as { message: string }).message);
      } else {
        setResendMessage(fallback);
      }
    } finally {
      setIsResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex items-center justify-center p-4">
      <Card className="max-w-2xl w-full p-8 md:p-12">
        <div className="text-center space-y-6">
          {/* Success Icon */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="absolute inset-0 bg-green-500/20 rounded-full animate-ping" />
              <div className="relative bg-green-500 text-white rounded-full p-4">
                <CheckCircle className="h-12 w-12" />
              </div>
            </div>
          </div>

          {/* Title */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
              ¡Cuenta creada exitosamente!
            </h1>
            <p className="text-lg text-gray-600">
              Solo un paso más para activar tu tienda
            </p>
          </div>

          {/* Email Info */}
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 space-y-3">
            <div className="flex items-center justify-center space-x-2 text-blue-700">
              <Mail className="h-5 w-5" />
              <span className="font-semibold">Revisa tu email</span>
            </div>
            <p className="text-sm text-gray-700">
              Hemos enviado un email de activación a:
            </p>
            <p className="font-mono font-semibold text-gray-900 break-all">
              {email}
            </p>
            <p className="text-sm text-gray-600">
              Haz clic en el enlace del email para activar tu cuenta y acceder
              al panel de administración.
            </p>
          </div>

          {/* Instructions */}
          <div className="bg-gray-50 rounded-lg p-6 text-left space-y-4">
            <h3 className="font-semibold text-gray-900">¿Qué hacer ahora?</h3>
            <ol className="space-y-3 text-sm text-gray-700">
              <li className="flex items-start">
                <span className="font-bold mr-2 text-purple-600">1.</span>
                <span>
                  <strong>Revisa tu bandeja de entrada</strong> y busca el email
                  de BCloud
                </span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2 text-purple-600">2.</span>
                <span>
                  <strong>Haz clic en el enlace de activación</strong> (expira
                  en 24 horas)
                </span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2 text-purple-600">3.</span>
                <span>
                  <strong>Configura tu tienda</strong> completando el proceso de
                  onboarding
                </span>
              </li>
              <li className="flex items-start">
                <span className="font-bold mr-2 text-purple-600">4.</span>
                <span>
                  <strong>¡Publica tu tienda!</strong> y empieza a vender online
                </span>
              </li>
            </ol>
          </div>

          {/* Resend Email */}
          <div className="space-y-3">
            <p className="text-sm text-gray-600">
              ¿No recibiste el email? Revisa tu carpeta de spam o reenvíalo:
            </p>
            <Button
              onClick={handleResendEmail}
              disabled={isResending}
              variant="outline"
              className="w-full sm:w-auto"
            >
              {isResending ? (
                <>
                  <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                  Reenviando...
                </>
              ) : (
                <>
                  <Mail className="mr-2 h-4 w-4" />
                  Reenviar email de activación
                </>
              )}
            </Button>

            {resendMessage && (
              <p
                className={`text-sm ${
                  resendMessage.startsWith("✓")
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >
                {resendMessage}
              </p>
            )}
          </div>

          {/* Back to Home */}
          <div className="pt-6 border-t">
            <Link href="/">
              <Button variant="ghost" className="w-full sm:w-auto">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Volver al inicio
              </Button>
            </Link>
          </div>

          {/* Support */}
          <p className="text-xs text-gray-500 pt-4">
            ¿Necesitas ayuda? Contáctanos en{" "}
            <a
              href="mailto:soporte@bcloud.shop"
              className="text-purple-600 hover:underline"
            >
              soporte@bcloud.shop
            </a>
          </p>
        </div>
      </Card>
    </div>
  );
}

export default function RegisterSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4" />
            <p className="text-gray-600">Cargando...</p>
          </div>
        </div>
      }
    >
      <RegisterSuccessContent />
    </Suspense>
  );
}
