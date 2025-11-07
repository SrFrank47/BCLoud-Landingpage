"use client";

import { useEffect, useRef } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Star, Quote, TrendingUp, Users, Clock, Award } from "lucide-react";
import { useGSAP, scrollTriggerFadeIn } from "@/hooks/useGSAP";

const testimonials = [
  {
    id: "1",
    name: "María González",
    role: "Dueña",
    storeName: "Botillería El Rincón",
    content:
      "BCLoud cambió completamente mi negocio. Antes vendía solo a clientes que pasaban por la tienda, ahora recibo pedidos todo el día. Las ventas subieron un 60% en 3 meses.",
    rating: 5,
    image: "/testimonials/maria.jpg",
    results: "Ventas +60% en 3 meses",
  },
  {
    id: "2",
    name: "Carlos Muñoz",
    role: "Propietario",
    storeName: "Minimarket Central",
    content:
      "Lo que más me gusta es lo fácil que fue implementarlo. En 20 minutos tenía mi tienda online funcionando. El soporte es excelente, siempre me ayudan cuando lo necesito.",
    rating: 5,
    image: "/testimonials/carlos.jpg",
    results: "Setup en 20 minutos",
  },
  {
    id: "3",
    name: "Ana Herrera",
    role: "Administradora",
    storeName: "Licores del Valle",
    content:
      "El sistema de QR para retiro eliminó todas las confusiones. Antes perdíamos tiempo buscando pedidos, ahora todo es automático. Los clientes están felices.",
    rating: 5,
    image: "/testimonials/ana.jpg",
    results: "Cero confusiones en entregas",
  },
  {
    id: "4",
    name: "Roberto Silva",
    role: "Dueño",
    storeName: "Express Market",
    content:
      "Los reportes me ayudan a entender mejor mi negocio. Sé qué productos vender más, en qué horarios tengo más demanda. Es como tener un consultor gratis.",
    rating: 5,
    image: "/testimonials/roberto.jpg",
    results: "Mejor gestión del inventario",
  },
];

const metrics = [
  {
    value: "150+",
    label: "Botillerías activas",
    icon: Users,
    description: "Tiendas que confían en BCLoud",
  },
  {
    value: "99.9%",
    label: "Uptime garantizado",
    icon: Award,
    description: "Disponibilidad del sistema",
  },
  {
    value: "15 min",
    label: "Setup promedio",
    icon: Clock,
    description: "Tiempo de implementación",
  },
  {
    value: "+42%",
    label: "Crecimiento ventas",
    icon: TrendingUp,
    description: "Incremento promedio",
  },
];

const trustBadges = [
  "Webpay Certificado",
  "Flow Partner",
  "SSL Seguro",
  "GDPR Compliant",
  "Soporte 24/7",
  "Uptime 99.9%",
];

export default function TestimonialsAndSocialProof() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP();

  useEffect(() => {
    if (sectionRef.current) {
      const testimonialCards = Array.from(
        sectionRef.current.querySelectorAll(".testimonial-card")
      );
      const metricCards = Array.from(
        sectionRef.current.querySelectorAll(".metric-card")
      );

      testimonialCards.forEach((card) => {
        scrollTriggerFadeIn(card);
      });

      metricCards.forEach((card) => {
        scrollTriggerFadeIn(card);
      });
    }
  }, []);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < rating
            ? "text-yellow-400 fill-current"
            : "text-gray-300 dark:text-gray-500"
        }`}
        aria-hidden="true"
      />
    ));
  };

  return (
    <section
      ref={sectionRef}
      id="testimonios"
      className="py-20 sm:py-32 bg-gray-50 dark:bg-gray-900"
      aria-labelledby="testimonials-title"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2
            id="testimonials-title"
            className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl"
          >
            Resultados reales de botillerías como la tuya
          </h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Más de 150 dueños de botillerías han transformado sus negocios con
            BCLoud.
          </p>
        </div>

        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-8 mb-16">
          {metrics.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.label}
                className="metric-card opacity-0 bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-shadow text-center border border-gray-100 dark:border-gray-700"
              >
                <div className="inline-flex w-12 h-12 items-center justify-center rounded-xl bg-blue-100 dark:bg-blue-900/40 mb-4">
                  <Icon
                    className="h-6 w-6 text-blue-600 dark:text-blue-400"
                    aria-hidden="true"
                  />
                </div>
                <div className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                  {metric.value}
                </div>
                <div className="text-sm font-semibold text-gray-700 dark:text-gray-300 mt-1">
                  {metric.label}
                </div>
                <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  {metric.description}
                </div>
              </div>
            );
          })}
        </div>

        {/* Testimonials */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 mb-16">
          {testimonials.map((testimonial) => (
            <Card
              key={testimonial.id}
              className="testimonial-card opacity-0 bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow border-0 overflow-hidden"
            >
              <CardContent className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <Quote
                    className="h-8 w-8 text-blue-600 dark:text-blue-400 flex-shrink-0 opacity-70"
                    aria-hidden="true"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-1 mb-2">
                      {renderStars(testimonial.rating)}
                    </div>
                    <blockquote className="text-gray-700 dark:text-gray-300 leading-relaxed mb-4">
                      &ldquo;{testimonial.content}&rdquo;
                    </blockquote>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.role} • {testimonial.storeName}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-semibold text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/30 px-3 py-1 rounded-full">
                      {testimonial.results}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Trust badges */}
        <div className="text-center">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6">
            Tecnología confiable y segura
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-4">
            {trustBadges.map((badge) => (
              <div
                key={badge}
                className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 shadow-sm"
              >
                {badge}
              </div>
            ))}
          </div>
        </div>

        {/* Final CTA */}
        <div className="mt-16 bg-gradient-to-r from-green-600 to-green-700 dark:from-green-700 dark:to-green-800 rounded-3xl p-8 text-center shadow-2xl">
          <h3 className="text-2xl font-bold text-white mb-4">
            Únete a estas botillerías exitosas
          </h3>
          <p className="text-green-100 dark:text-green-200 mb-6 max-w-2xl mx-auto">
            No esperes más para hacer crecer tu negocio. Setup gratuito y
            soporte personalizado incluido.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#contacto"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-xl text-green-600 dark:text-green-500 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 dark:focus:ring-green-600"
            >
              Comenzar gratis ahora
            </a>
            <a
              href="#planes"
              className="inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-xl text-white bg-green-500 dark:bg-green-600 hover:bg-green-400 dark:hover:bg-green-500 transition-colors border border-green-400 dark:border-green-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-300 dark:focus:ring-green-500"
            >
              Ver planes y precios
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
