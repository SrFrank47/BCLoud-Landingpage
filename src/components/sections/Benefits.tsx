"use client";

import { useEffect, useRef } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ShoppingCart,
  CreditCard,
  QrCode,
  BarChart3,
  Smartphone,
  CheckCircle,
} from "lucide-react";
import { useGSAP, scrollTriggerFadeIn } from "@/hooks/useGSAP";

const benefits = [
  {
    id: "catalog",
    title: "Catálogo Digital Inteligente",
    description:
      "Sube tus productos con fotos, precios y stock. Categorización automática y búsqueda avanzada.",
    icon: ShoppingCart,
    features: [
      "Subida masiva de productos",
      "Control de inventario en tiempo real",
      "Categorías automáticas",
      "Búsqueda por código de barras",
    ],
    gradient: "from-blue-500 to-blue-600",
  },
  {
    id: "payments",
    title: "Pagos 100% Chilenos",
    description:
      "Acepta todas las formas de pago locales. Tus clientes pagan como prefieren.",
    icon: CreditCard,
    features: [
      "Webpay (Transbank)",
      "Flow (todas las tarjetas)",
      "MercadoPago Chile",
      "Transferencias bancarias",
    ],
    gradient: "from-green-500 to-green-600",
  },
  {
    id: "pickup",
    title: "Retiro con Código QR",
    description:
      "Elimina confusiones. El cliente escanea el QR y retira su pedido al instante.",
    icon: QrCode,
    features: [
      "QR único por pedido",
      "Notificaciones automáticas",
      "Control de entregas",
      "Historial completo",
    ],
    gradient: "from-purple-500 to-purple-600",
  },
  {
    id: "reports",
    title: "Reportes que Importan",
    description:
      "Ve el crecimiento de tu negocio con datos claros y accionables.",
    icon: BarChart3,
    features: [
      "Ventas diarias/mensuales",
      "Productos más vendidos",
      "Horarios de mayor demanda",
      "Análisis de clientes",
    ],
    gradient: "from-orange-500 to-orange-600",
  },
  {
    id: "mobile",
    title: "Administración en tu Bolsillo",
    description:
      "Gestiona tu tienda desde cualquier lugar. Notificaciones en tiempo real.",
    icon: Smartphone,
    features: [
      "Gestión de pedidos",
      "Control de inventario",
      "Notificaciones push",
      "Dashboard móvil",
    ],
    gradient: "from-indigo-500 to-indigo-600",
  },
];

export default function Benefits() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP();

  useEffect(() => {
    if (sectionRef.current) {
      const cards = Array.from(
        sectionRef.current.querySelectorAll(".benefit-card")
      );
      cards.forEach((card) => {
        scrollTriggerFadeIn(card);
      });
    }
  }, []);

  return (
    <section
      ref={sectionRef}
      id="beneficios"
      className="py-20 sm:py-32 bg-gray-50 dark:bg-gray-900"
      aria-labelledby="benefits-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2
            id="benefits-title"
            className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
          >
            Todo lo que necesitas para vender más
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Cada funcionalidad está pensada para hacer crecer tu botillería sin
            complicaciones técnicas.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon;
            return (
              <Card
                key={benefit.id}
                className="benefit-card opacity-0 group hover:shadow-xl transition-all duration-300 border-0 shadow-lg bg-white dark:bg-gray-800 overflow-hidden"
              >
                <CardHeader className="pb-4">
                  <div
                    className={`inline-flex w-12 h-12 items-center justify-center rounded-xl bg-gradient-to-r ${benefit.gradient} mb-4`}
                  >
                    <Icon className="h-6 w-6 text-white" aria-hidden="true" />
                  </div>
                  <CardTitle className="text-xl font-semibold text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                    {benefit.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600 dark:text-gray-300 text-base leading-relaxed">
                    {benefit.description}
                  </CardDescription>
                </CardHeader>

                <CardContent className="pt-0">
                  <ul className="space-y-3">
                    {benefit.features.map((feature) => (
                      <li key={feature} className="flex items-center gap-3">
                        <CheckCircle
                          className="h-5 w-5 text-green-500 flex-shrink-0"
                          aria-hidden="true"
                        />
                        <span className="text-sm text-gray-700 dark:text-gray-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA dentro de la sección */}
        <div className="mt-16 text-center">
          <div className="bg-blue-600 dark:bg-blue-800 rounded-2xl p-8 shadow-xl">
            <h3 className="text-2xl font-bold text-white mb-4">
              ¿Listo para digitalizar tu botillería?
            </h3>
            <p className="text-blue-100 dark:text-blue-200 mb-6 max-w-2xl mx-auto">
              Únete a más de 150 botillerías que ya crecieron sus ventas con
              BCLoud. Setup gratuito y soporte personalizado.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#contacto"
                className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-xl text-blue-600 dark:text-blue-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-blue-400"
              >
                Comenzar ahora
              </a>
              <a
                href="#como-funciona"
                className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-xl text-white bg-blue-500 dark:bg-blue-600 hover:bg-blue-400 dark:hover:bg-blue-700 transition-colors border border-blue-400 dark:border-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-300 dark:focus:ring-blue-500"
              >
                Ver cómo funciona
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
