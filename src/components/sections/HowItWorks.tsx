"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Store,
  Package,
  ShoppingBag,
  ArrowRight,
  Clock,
  Zap,
  Target,
} from "lucide-react";
import { useScrollTrigger } from "@/hooks/useScrollTrigger";

const steps = [
  {
    id: 1,
    title: "Crea tu tienda online",
    description:
      "Regístrate gratis y configura tu perfil. Subimos tu logo, información de contacto y horarios de atención.",
    icon: Store,
    duration: "5 minutos",
    details: [
      "Registro gratuito sin tarjeta",
      "Asistente de configuración guiada",
      "Personalización de colores y logo",
      "Configuración de zona de delivery",
    ],
    color: "blue",
  },
  {
    id: 2,
    title: "Carga tus productos",
    description:
      "Sube tu catálogo masivamente desde Excel o uno por uno. Incluye fotos, precios y stock disponible.",
    icon: Package,
    duration: "10 minutos",
    details: [
      "Importación masiva desde Excel",
      "Categorización automática",
      "Optimización de imágenes",
      "Control de inventario integrado",
    ],
    color: "green",
  },
  {
    id: 3,
    title: "Empieza a vender",
    description:
      "Comparte el link de tu tienda y recibe pedidos. Los clientes pagan online y retiran con código QR.",
    icon: ShoppingBag,
    duration: "Inmediato",
    details: [
      "Link personalizado de tu tienda",
      "Pedidos automáticos por WhatsApp",
      "Pagos Webpay y Flow",
      "Sistema de retiro con QR",
    ],
    color: "purple",
  },
];

const quickStats = [
  { icon: Clock, label: "Setup promedio", value: "15 min" },
  { icon: Zap, label: "Primeras ventas", value: "< 24h" },
  { icon: Target, label: "Incremento ventas", value: "+40%" },
];

export default function HowItWorks() {
  const sectionRef = useScrollTrigger();

  const getColorClasses = (color: string) => {
    const colors = {
      blue: "bg-blue-100 text-blue-600 border-blue-200",
      green: "bg-green-100 text-green-600 border-green-200",
      purple: "bg-purple-100 text-purple-600 border-purple-200",
    };
    return colors[color as keyof typeof colors] || colors.blue;
  };

  const getGradientClasses = (color: string) => {
    const gradients = {
      blue: "from-blue-500 to-blue-600",
      green: "from-green-500 to-green-600",
      purple: "from-purple-500 to-purple-600",
    };
    return gradients[color as keyof typeof gradients] || gradients.blue;
  };

  return (
    <section
      ref={sectionRef}
      id="como-funciona"
      className="py-20 sm:py-32 bg-background dark:bg-background"
      aria-labelledby="how-it-works-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            id="how-it-works-title"
            className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
          >
            Digitalización en 3 pasos simples
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            No necesitas conocimientos técnicos. Te acompañamos en cada paso
            para que tengas tu tienda online funcionando hoy.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-12 lg:space-y-16">
          {steps.map((step, index) => {
            const Icon = step.icon;
            const isEven = index % 2 === 0;

            return (
              <div
                key={step.id}
                className={`step-card animate-fade-in flex flex-col lg:flex-row items-center gap-8 lg:gap-16 ${
                  isEven ? "" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content */}
                <div className="flex-1 text-center lg:text-left">
                  <div className="flex items-center justify-center lg:justify-start gap-4 mb-6">
                    <div
                      className={`inline-flex w-16 h-16 items-center justify-center rounded-2xl bg-gradient-to-r ${getGradientClasses(
                        step.color
                      )} shadow-lg`}
                    >
                      <Icon className="h-8 w-8 text-white" aria-hidden="true" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
                        Paso {step.id}
                      </div>
                      <div
                        className={`text-sm font-medium px-3 py-1 rounded-full border ${getColorClasses(
                          step.color
                        )}`}
                      >
                        {step.duration}
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                    {step.title}
                  </h3>

                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {step.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {step.details.map((detail) => (
                      <li
                        key={detail}
                        className="flex items-start gap-3 text-gray-700 dark:text-gray-300"
                      >
                        <ArrowRight
                          className="h-5 w-5 text-green-500 flex-shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Visual placeholder */}
                <div className="flex-1 max-w-md lg:max-w-lg">
                  <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 border-2 border-gray-200 dark:border-gray-700 shadow-xl">
                    <CardContent className="p-8">
                      <div className="aspect-square bg-white dark:bg-gray-700 rounded-xl shadow-inner flex items-center justify-center">
                        <Icon
                          className={`h-20 w-20 text-gray-400 dark:text-gray-300`}
                          aria-hidden="true"
                        />
                      </div>
                      <div className="mt-6 space-y-3">
                        <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded animate-pulse" />
                        <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded animate-pulse w-3/4" />
                        <div className="h-4 bg-gray-200 dark:bg-gray-600 rounded animate-pulse w-1/2" />
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            );
          })}
        </div>

        {/* Quick stats */}
        <div className="mt-20 bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-800 dark:to-indigo-900 rounded-3xl p-8 shadow-2xl">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">
              Resultados que puedes esperar
            </h3>
            <p className="text-blue-100 dark:text-blue-200">
              Estas son las métricas promedio de nuestros clientes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {quickStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="stat-card animate-fade-in text-center bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20"
                >
                  <div className="inline-flex w-12 h-12 items-center justify-center rounded-xl bg-white/20 mb-4">
                    <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  <div className="text-3xl font-bold text-white mb-2">
                    {stat.value}
                  </div>
                  <div className="text-blue-100 text-sm">{stat.label}</div>
                </div>
              );
            })}
          </div>

          <div className="text-center mt-8">
            <Button
              size="lg"
              className="bg-white dark:bg-gray-800 text-blue-600 dark:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-700 shadow-lg hover:shadow-xl transition-all"
              asChild
            >
              <a href="#contacto">Quiero estos resultados</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
