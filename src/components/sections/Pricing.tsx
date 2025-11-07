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
import { formatCurrency } from "@/lib/utils";
import SafeDiv from "@/components/ui/SafeDiv";
import { useScrollTrigger } from "@/hooks/useScrollTrigger";
import TenantRegistrationForm from "@/components/TenantRegistrationForm";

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

  return (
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
            Empieza gratis y escala según creces. Sin contratos anuales, cancela
            cuando quieras.
          </p>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-8">
          {plans.map((plan) => {
            const Icon = plan.icon;
            return (
              <Card
                key={plan.id}
                className={`plan-card animate-fade-in relative overflow-hidden transition-all duration-300 hover:shadow-2xl ${
                  plan.popular
                    ? "ring-2 ring-green-500 shadow-xl scale-105 lg:scale-110"
                    : "shadow-lg hover:shadow-xl"
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-green-500 text-white px-4 py-1 text-sm font-semibold rounded-bl-lg">
                    Más popular
                  </div>
                )}

                <CardHeader className="text-center pb-8">
                  <div
                    className={`inline-flex w-16 h-16 items-center justify-center rounded-2xl ${getIconColorClasses(
                      plan.color
                    )} mx-auto mb-4`}
                  >
                    <Icon className="h-8 w-8" aria-hidden="true" />
                  </div>

                  <CardTitle className="text-2xl font-bold text-gray-900 dark:text-gray-100">
                    {plan.name}
                  </CardTitle>

                  <div className="mt-4">
                    <span className="text-4xl font-extrabold text-gray-900 dark:text-gray-100">
                      {plan.price === 0 ? "Gratis" : formatCurrency(plan.price)}
                    </span>
                    {plan.price > 0 && (
                      <span className="text-lg text-gray-600">
                        /{plan.period}
                      </span>
                    )}
                  </div>

                  <CardDescription className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                    {plan.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="px-6 pb-8">
                  {/* Botones especiales para plan Pro */}
                  {plan.id === "pro" ? (
                    <div className="space-y-3 mb-8">
                      {/* Botón principal: Comenzar */}
                      <Button
                        size="lg"
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all"
                        onClick={() => handlePlanSelect("pro")}
                      >
                        Comenzar ahora
                      </Button>
                      {/* Botón secundario: Prueba gratis */}
                      <Button
                        size="sm"
                        variant="outline"
                        className="w-full border-green-600 text-green-600 hover:bg-green-50 dark:border-green-500 dark:text-green-400 dark:hover:bg-green-950/30"
                        onClick={() => handlePlanSelect("pro")}
                      >
                        Probar 30 días gratis
                      </Button>
                    </div>
                  ) : (
                    /* Botón único para otros planes */
                    <Button
                      size="lg"
                      className={`w-full mb-8 ${getButtonColorClasses(
                        plan.color,
                        plan.popular
                      )}`}
                      onClick={() => {
                        if (plan.id === "business") {
                          window.location.href = "#contacto";
                        } else {
                          handlePlanSelect(plan.id as "freemium" | "pro");
                        }
                      }}
                    >
                      {plan.cta}
                    </Button>
                  )}

                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-3">
                        Incluye:
                      </h4>
                      <ul className="space-y-3">
                        {plan.features.map((feature) => (
                          <li key={feature} className="flex items-start gap-3">
                            <Check
                              className="h-5 w-5 text-green-500 dark:text-green-400 flex-shrink-0 mt-0.5"
                              aria-hidden="true"
                            />
                            <span className="text-sm text-gray-700 dark:text-gray-300">
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {plan.limitations.length > 0 && (
                      <div className="pt-4 border-t border-gray-100 dark:border-gray-700">
                        <h4 className="font-semibold text-gray-700 dark:text-gray-400 mb-3 text-sm">
                          Limitaciones:
                        </h4>
                        <ul className="space-y-2">
                          {plan.limitations.map((limitation) => (
                            <li
                              key={limitation}
                              className="flex items-start gap-3"
                            >
                              <div className="w-2 h-2 bg-gray-400 dark:bg-gray-500 rounded-full flex-shrink-0 mt-2" />
                              <span className="text-sm text-gray-600 dark:text-gray-400">
                                {limitation}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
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
  );
}
