"use client";

import { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check, Star, Zap, Building2, Crown } from "lucide-react";
import { formatCurrency, generateStructuredData } from "@/lib/utils";
import SafeDiv from "@/components/ui/SafeDiv";
import { useScrollTrigger } from "@/hooks/useScrollTrigger";
import TenantRegistrationForm from "@/components/TenantRegistrationForm";
import Script from "next/script";

const plans = [
  {
    id: "freemium",
    name: "Freemium",
    price: 0,
    period: "mes",
    description: "Perfecto para empezar a digitalizar tu botillería",
    features: [
      "Hasta 50 productos",
      "Tienda online básica",
      "Pagos Webpay",
      "Retiro con QR",
      "Soporte por email",
      "Sin comisiones por venta",
    ],
    limitations: ['Marca "Powered by BCLoud"', "Hasta 20 pedidos/mes"],
    cta: "Comenzar gratis",
    popular: false,
    icon: Zap,
    color: "blue",
  },
  {
    id: "pro",
    name: "Pro",
    price: 29990,
    period: "mes",
    description: "Ideal para botillerías consolidadas que quieren crecer",
    features: [
      "Productos ilimitados",
      "Tienda personalizada",
      "Todos los métodos de pago",
      "Reportes avanzados",
      "Soporte prioritario",
      "Integración WhatsApp",
      "Multi-sucursal (hasta 3)",
      "Sin límite de pedidos",
    ],
    limitations: [],
    cta: "Prueba 30 días gratis",
    popular: true,
    icon: Star,
    color: "green",
  },
  {
    id: "business",
    name: "Business",
    price: 79990,
    period: "mes",
    description: "Para cadenas de botillerías y grandes operaciones",
    features: [
      "Todo lo de Pro",
      "Sucursales ilimitadas",
      "API personalizada",
      "Manager dedicado",
      "Capacitación presencial",
      "Integraciones avanzadas",
      "Dashboard ejecutivo",
      "SLA 99.9% uptime",
    ],
    limitations: [],
    cta: "Contactar ventas",
    popular: false,
    icon: Crown,
    color: "purple",
  },
];

export default function Pricing() {
  const sectionRef = useScrollTrigger();
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<
    "freemium" | "pro" | "business"
  >("freemium");

  const handlePlanSelect = (planId: "freemium" | "pro" | "business") => {
    setSelectedPlan(planId);
    setIsFormOpen(true);
  };

  const getIconColorClasses = (color: string) => {
    const colors = {
      blue: "bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400",
      green:
        "bg-green-100 dark:bg-green-900/40 text-green-600 dark:text-green-400",
      purple:
        "bg-purple-100 dark:bg-purple-900/40 text-purple-600 dark:text-purple-400",
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getButtonColorClasses = (color: string, popular: boolean) => {
    if (popular) {
      return "bg-green-600 dark:bg-green-700 hover:bg-green-700 dark:hover:bg-green-600 text-white shadow-lg hover:shadow-xl";
    }

    const colors = {
      blue: "bg-blue-600 dark:bg-blue-700 hover:bg-blue-700 dark:hover:bg-blue-600 text-white",
      green:
        "bg-green-600 dark:bg-green-700 hover:bg-green-700 dark:hover:bg-green-600 text-white",
      purple:
        "bg-purple-600 dark:bg-purple-700 hover:bg-purple-700 dark:hover:bg-purple-600 text-white",
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  // Generate structured data for pricing plans
  const pricingStructuredData = generateStructuredData("Product", {
    name: "BCLoud - Planes de Suscripción",
    description:
      "Planes de suscripción para digitalizar botillerías en Chile. Desde plan Freemium gratuito hasta plan Business para grandes operaciones.",
    offers: plans.map((plan) => ({
      "@type": "Offer",
      name: `Plan ${plan.name}`,
      price: plan.price.toString(),
      priceCurrency: "CLP",
      priceValidUntil: "2025-12-31",
      availability: "https://schema.org/InStock",
      url: "https://bcloud.shop",
      description: plan.description,
      eligibleRegion: {
        "@type": "Country",
        name: "Chile",
      },
    })),
  });

  return (
    <>
      <Script
        id="pricing-structured-data"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: pricingStructuredData }}
      />
      <section
        ref={sectionRef}
        id="planes"
        className="py-20 sm:py-32 bg-background dark:bg-background"
        aria-labelledby="pricing-title"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-16">
            <h2
              id="pricing-title"
              className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
            >
              Planes que se adaptan a tu negocio
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              Empieza gratis y escala según creces. Sin contratos anuales,
              cancela cuando quieras.
            </p>
          </div>

          {/* Pricing cards */}
          <div className="grid grid-cols-1 gap-6 lg:gap-6 lg:grid-cols-3 items-stretch">
            {plans.map((plan, index) => {
              const Icon = plan.icon;
              const isPro = plan.popular;
              return (
                <div
                  key={plan.id}
                  className={`relative flex flex-col ${
                    isPro ? "lg:scale-105 z-10" : ""
                  }`}
                >
                  {/* Badge destacado para Pro */}
                  {isPro && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20">
                      <div className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-1.5 rounded-full text-xs font-semibold shadow-md flex items-center gap-1.5">
                        <Star className="h-3.5 w-3.5 fill-current" />
                        <span>El más recomendado</span>
                      </div>
                    </div>
                  )}

                  <Card
                    className={`plan-card animate-fade-in relative overflow-hidden transition-all duration-300 flex flex-col h-full ${
                      isPro
                        ? "ring-2 ring-green-500 dark:ring-green-400 shadow-xl border-2 border-green-500 dark:border-green-400"
                        : "shadow-lg hover:shadow-xl border border-gray-200 dark:border-gray-700"
                    }`}
                  >
                    <CardHeader
                      className={`text-center ${isPro ? "pt-6" : "pb-6"}`}
                    >
                      {/* Icono */}
                      <div
                        className={`inline-flex w-16 h-16 items-center justify-center rounded-2xl ${
                          isPro
                            ? "bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-md"
                            : getIconColorClasses(plan.color)
                        } mx-auto mb-4 transition-transform hover:scale-105`}
                      >
                        <Icon className="h-8 w-8" aria-hidden="true" />
                      </div>

                      {/* Nombre del plan */}
                      <CardTitle
                        className={`text-2xl font-bold mb-2 ${
                          isPro
                            ? "text-green-700 dark:text-green-400"
                            : "text-gray-900 dark:text-gray-100"
                        }`}
                      >
                        {plan.name}
                      </CardTitle>

                      {/* Precio */}
                      <div className="mt-4 mb-3">
                        <div className="flex items-baseline justify-center gap-2">
                          <span
                            className={`text-4xl font-extrabold ${
                              isPro
                                ? "text-green-600 dark:text-green-400"
                                : "text-gray-900 dark:text-gray-100"
                            }`}
                          >
                            {plan.price === 0
                              ? "Gratis"
                              : formatCurrency(plan.price)}
                          </span>
                          {plan.price > 0 && (
                            <span className="text-lg text-gray-600 dark:text-gray-400">
                              /{plan.period}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Descripción */}
                      <CardDescription className="mt-3 text-gray-600 dark:text-gray-300 leading-relaxed">
                        {plan.description}
                      </CardDescription>
                    </CardHeader>

                    <CardContent className="px-6 pb-6 flex-1 flex flex-col">
                      <div className="space-y-4 flex-1">
                        {/* Features */}
                        <div>
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-sm">
                            Incluye:
                          </h4>
                          <ul className="space-y-2.5">
                            {plan.features.map((feature) => (
                              <li
                                key={feature}
                                className="flex items-start gap-3"
                              >
                                <Check
                                  className={`h-5 w-5 text-green-500 dark:text-green-400 flex-shrink-0 mt-0.5 ${
                                    isPro ? "stroke-[2.5]" : ""
                                  }`}
                                  aria-hidden="true"
                                />
                                <span className="text-sm text-gray-700 dark:text-gray-300">
                                  {feature}
                                </span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Limitaciones */}
                        {plan.limitations.length > 0 && (
                          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                            <h4 className="font-semibold text-gray-700 dark:text-gray-400 mb-3 text-sm">
                              Limitaciones:
                            </h4>
                            <ul className="space-y-2">
                              {plan.limitations.map((limitation) => (
                                <li
                                  key={limitation}
                                  className="flex items-start gap-3"
                                >
                                  <div className="w-1.5 h-1.5 bg-gray-400 dark:bg-gray-500 rounded-full flex-shrink-0 mt-2" />
                                  <span className="text-sm text-gray-600 dark:text-gray-400">
                                    {limitation}
                                  </span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}

                        {/* Badge de valor para Pro */}
                        {isPro && (
                          <div className="mt-4 pt-4 border-t border-green-200 dark:border-green-800">
                            <div className="bg-green-50 dark:bg-green-950/30 rounded-lg p-3 text-center">
                              <p className="text-xs font-semibold text-green-700 dark:text-green-400">
                                💡 Mejor relación precio/valor
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              );
            })}
          </div>

          {/* Info sobre planes */}
          <div className="mt-12 text-center">
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-6 max-w-3xl mx-auto border border-slate-200 dark:border-slate-700">
              <p className="text-sm text-slate-600 dark:text-slate-400">
                <strong className="text-slate-900 dark:text-slate-100">
                  Nota:
                </strong>{" "}
                Todos los registros comienzan con el plan{" "}
                <strong>Freemium (Gratis)</strong>. Podrás cambiar a un plan
                superior desde el dashboard después de activar tu cuenta.
              </p>
            </div>
          </div>

          {/* Botón principal para crear cuenta */}
          <div className="mt-12 text-center">
            <div className="bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-700 dark:to-purple-700 rounded-2xl p-8 max-w-2xl mx-auto shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-4">
                ¿Listo para comenzar?
              </h3>
              <p className="text-blue-100 dark:text-blue-200 mb-6">
                Crea tu cuenta gratis y empieza a digitalizar tu botillería hoy
                mismo. Sin tarjeta de crédito, sin compromiso.
              </p>
              <Button
                size="lg"
                className="bg-white text-blue-600 hover:bg-blue-50 dark:bg-white dark:text-blue-600 dark:hover:bg-blue-50 font-bold text-lg px-8 py-6 shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                onClick={() => {
                  setSelectedPlan("freemium");
                  setIsFormOpen(true);
                }}
              >
                Crear mi tienda gratis
              </Button>
              <p className="text-xs text-blue-100 dark:text-blue-200 mt-4">
                Al registrarte, recibirás un email de confirmación
              </p>
            </div>
          </div>

          {/* Additional info */}
          <div className="mt-16 text-center">
            <div className="bg-blue-50 dark:bg-blue-950/50 rounded-2xl p-8 max-w-4xl mx-auto">
              <Building2 className="h-12 w-12 text-blue-600 dark:text-blue-400 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                ¿Tienes una cadena de botillerías?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
                Ofrecemos planes empresariales personalizados con descuentos por
                volumen, capacitación presencial y soporte dedicado. Contacta a
                nuestro equipo comercial.
              </p>
              <Button
                variant="outline"
                size="lg"
                className="dark:border-blue-700 dark:text-blue-400 dark:hover:bg-blue-900/30"
                asChild
              >
                <a href="#contacto">Solicitar cotización empresarial</a>
              </Button>
            </div>
          </div>

          {/* Money back guarantee */}
          <SafeDiv className="mt-12 text-center">
            <SafeDiv className="inline-flex items-center gap-3 bg-green-50 dark:bg-green-900/30 border border-green-200 dark:border-green-800 rounded-full px-6 py-3">
              <SafeDiv className="w-8 h-8 bg-green-100 dark:bg-green-800 rounded-full flex items-center justify-center">
                <Check className="h-5 w-5 text-green-600 dark:text-green-400" />
              </SafeDiv>
              <span className="text-sm font-medium text-green-800 dark:text-green-300">
                Garantía de 30 días. Si no estás satisfecho, te devolvemos el
                dinero.
              </span>
            </SafeDiv>
          </SafeDiv>
        </div>

        {/* Registration Form Modal */}
        <TenantRegistrationForm
          isOpen={isFormOpen}
          onClose={() => setIsFormOpen(false)}
          selectedPlan={selectedPlan}
        />
      </section>
    </>
  );
}
