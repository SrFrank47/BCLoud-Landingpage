"use client";

import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Badge, type BadgeProps } from "@/components/ui/badge";
import {
  useGSAP,
  scrollTriggerFadeIn,
  staggerAnimation,
} from "@/hooks/useGSAP";
import { generateStructuredData } from "@/lib/utils";
import { HelpCircle, Search, ChevronRight } from "lucide-react";

// Definir tipos para las categorías y datos de FAQ
type CategoryType = "pricing" | "technical" | "general" | "legal";

type FAQItem = {
  id: string;
  question: string;
  answer: string;
  category: CategoryType;
};

// Datos de categorías para los filtros
const categories = [
  { id: "all", name: "Todas" },
  { id: "pricing", name: "Precios" },
  { id: "technical", name: "Técnicas" },
  { id: "general", name: "Generales" },
  { id: "legal", name: "Legales" },
] satisfies Array<{ id: "all" | CategoryType; name: string }>;

const categoryBadgeVariants: Record<
  CategoryType,
  NonNullable<BadgeProps["variant"]>
> = {
  pricing: "blue",
  technical: "green",
  general: "orange",
  legal: "purple",
};

// Datos de preguntas frecuentes
const faqs: FAQItem[] = [
  {
    id: "costo-setup",
    question: "¿Cuánto cuesta implementar BCLoud en mi botillería?",
    answer:
      "El setup es completamente gratuito. Puedes empezar con nuestro plan Freemium sin costo alguno, que incluye hasta 50 productos y 20 pedidos mensuales. Los planes pagos comienzan desde $29.990 mensuales sin compromiso anual.",
    category: "pricing",
  },
  {
    id: "tiempo-implementacion",
    question: "¿Cuánto tiempo toma tener mi tienda online funcionando?",
    answer:
      "En promedio, nuestros clientes tienen su tienda completamente operativa en 15 minutos. El proceso incluye registro, subida de productos y configuración de pagos. Nuestro equipo te acompaña paso a paso durante la implementación.",
    category: "technical",
  },
  {
    id: "metodos-pago",
    question: "¿Qué métodos de pago puedo ofrecer a mis clientes?",
    answer:
      "BCLoud integra todos los métodos de pago populares en Chile: Webpay (Transbank), Flow, MercadoPago y transferencias bancarias. Tus clientes pueden pagar con tarjetas de crédito, débito, billeteras digitales y transferencias.",
    category: "technical",
  },
  {
    id: "migracion-excel",
    question: "¿Puedo migrar mi inventario desde Excel?",
    answer:
      "Sí, absolutamente. BCLoud permite importar productos masivamente desde archivos Excel con un formato simple. También ofrecemos asistencia gratuita para la migración de datos si lo necesitas.",
    category: "technical",
  },
  {
    id: "soporte-tecnico",
    question: "¿Qué tipo de soporte técnico ofrecen?",
    answer:
      "Ofrecemos soporte por email para todos los planes, soporte prioritario para plan Pro, y manager dedicado para plan Business. También incluimos documentación completa, videos tutoriales y capacitación inicial gratuita.",
    category: "general",
  },
  {
    id: "cancelacion",
    question: "¿Puedo cancelar mi suscripción en cualquier momento?",
    answer:
      "Sí, no hay contratos anuales ni penalidades por cancelación. Puedes cancelar tu suscripción en cualquier momento desde tu panel de administración. Los datos se mantienen disponibles por 30 días después de la cancelación.",
    category: "general",
  },
  {
    id: "seguridad-datos",
    question: "¿Mis datos y los de mis clientes están seguros?",
    answer:
      "Absolutamente. Utilizamos cifrado SSL de grado bancario, cumplimos con normativas de protección de datos chilenas e internacionales, y realizamos backups automáticos diarios. Tus datos están alojados en servidores seguros con uptime 99.9%.",
    category: "legal",
  },
  {
    id: "multiples-sucursales",
    question: "¿Puedo manejar múltiples sucursales?",
    answer:
      "Sí, el plan Pro incluye hasta 3 sucursales y el plan Business permite sucursales ilimitadas. Cada sucursal puede tener su propio inventario, horarios y configuraciones, pero se administran desde un panel centralizado.",
    category: "technical",
  },
  {
    id: "comisiones-ventas",
    question: "¿Cobran comisión por cada venta?",
    answer:
      "No, BCLoud no cobra comisiones por ventas. Solo pagas la suscripción mensual fija. Las únicas comisiones son las de los procesadores de pago (Webpay, Flow, etc.) que son estándar del mercado.",
    category: "pricing",
  },
  {
    id: "licencia-alcohol",
    question: "¿Necesito permisos especiales para vender alcohol online?",
    answer:
      "BCLoud cumple con la regulación chilena para venta de alcohol. Sin embargo, debes asegurarte de tener las licencias municipales correspondientes para venta de alcohol en tu comuna. Nuestro sistema incluye verificación de edad (+18) automática.",
    category: "legal",
  },
];

export default function FAQ() {
  const sectionRef = useRef<HTMLElement>(null);
  const faqItemsRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [expandedItem, setExpandedItem] = useState<string | null>(null);

  useGSAP();

  // Filtrar FAQs por categoría seleccionada
  const filteredFaqs =
    activeCategory === "all"
      ? faqs
      : faqs.filter((faq) => faq.category === activeCategory);

  // Manejar la expansión de un elemento para animaciones
  const handleExpand = (value: string) => {
    setExpandedItem(value === expandedItem ? null : value);
  };

  useEffect(() => {
    if (sectionRef.current) {
      scrollTriggerFadeIn(sectionRef.current);
    }
  }, []);

  // Aplicar animaciones stagger a los elementos de FAQ cuando cambia la categoría
  useEffect(() => {
    if (faqItemsRef.current) {
      const faqElements = faqItemsRef.current.querySelectorAll(".faq-item");

      // Reset opacity para animación
      gsap.set(faqElements, { opacity: 0, y: 20 });

      // Aplicar animación stagger
      staggerAnimation(Array.from(faqElements), 0.08);
    }
  }, [activeCategory]);

  // Generate FAQ structured data
  const faqStructuredData = generateStructuredData("FAQPage", {
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  });

  // Helper para obtener color de badge según categoría
  const getCategoryBadgeVariant = (category: CategoryType) => {
    return categoryBadgeVariants[category] ?? "default";
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: faqStructuredData }}
      />

      <section
        ref={sectionRef}
        id="faq"
        className="py-20 sm:py-32 bg-white dark:bg-gray-950 opacity-0 overflow-hidden"
        aria-labelledby="faq-title"
      >
        <div
          className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8"
          suppressHydrationWarning={true}
        >
          {/* Header con efecto gradiente */}
          <div className="text-center mb-10" suppressHydrationWarning={true}>
            <div className="inline-block">
              <Badge className="mb-4 px-3 py-1 text-sm bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-300 border-none">
                <HelpCircle className="w-4 h-4 mr-1" /> FAQ
              </Badge>
            </div>
            <h2
              id="faq-title"
              className="text-3xl font-bold tracking-tight sm:text-4xl bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-purple-600 dark:from-blue-400 dark:to-purple-400 inline-block"
            >
              Preguntas Frecuentes
            </h2>
            <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Resolvemos las dudas más comunes sobre BCLoud
            </p>
          </div>

          {/* Filtros por categoría */}
          <div
            className="flex flex-wrap justify-center gap-2 mb-10"
            suppressHydrationWarning={true}
          >
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={activeCategory === category.id ? "default" : "outline"}
                size="sm"
                onClick={() => setActiveCategory(category.id)}
                className={`rounded-full transition-all ${
                  activeCategory === category.id
                    ? "bg-blue-600 dark:bg-blue-700 text-white scale-105"
                    : "bg-transparent dark:bg-transparent text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                }`}
              >
                {category.name}
              </Button>
            ))}
          </div>

          {/* FAQ Accordion */}
          <div className="relative z-10" suppressHydrationWarning={true}>
            {/* Efectos decorativos */}
            <div className="absolute -z-10 top-1/2 -left-64 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/5 rounded-full blur-3xl"></div>
            <div className="absolute -z-10 bottom-0 -right-64 w-96 h-96 bg-purple-500/10 dark:bg-purple-500/5 rounded-full blur-3xl"></div>

            <div ref={faqItemsRef} className="space-y-4 relative">
              <Accordion
                type="single"
                collapsible
                className="w-full"
                value={expandedItem || undefined}
                onValueChange={handleExpand}
              >
                {filteredFaqs.length > 0 ? (
                  filteredFaqs.map((faq) => (
                    <AccordionItem
                      key={faq.id}
                      value={faq.id}
                      className={`faq-item bg-white dark:bg-gray-900 rounded-xl px-6 py-2 border border-gray-200 dark:border-gray-800 hover:border-blue-300 dark:hover:border-blue-700 shadow-sm hover:shadow-md transition-all duration-300 ${
                        expandedItem === faq.id
                          ? "ring-2 ring-blue-200 dark:ring-blue-800 shadow-md"
                          : ""
                      }`}
                    >
                      <AccordionTrigger
                        className="group text-left font-semibold text-gray-900 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 py-6 text-base sm:text-lg flex items-center justify-between"
                        aria-describedby={`faq-answer-${faq.id}`}
                      >
                        <div className="flex items-center gap-2">
                          <Badge
                            variant={getCategoryBadgeVariant(faq.category)}
                            className="hidden md:flex items-center gap-1 text-xs"
                          >
                            {faq.category === "pricing" && "$"}
                            {faq.category === "technical" && "⚙️"}
                            {faq.category === "general" && "ℹ️"}
                            {faq.category === "legal" && "📜"}
                            {categories.find((c) => c.id === faq.category)
                              ?.name || faq.category}
                          </Badge>
                          <span>{faq.question}</span>
                        </div>
                      </AccordionTrigger>
                      <AccordionContent
                        id={`faq-answer-${faq.id}`}
                        className="text-gray-700 dark:text-gray-300 leading-relaxed pb-6 text-base animate-in fade-in duration-300"
                      >
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))
                ) : (
                  <div className="text-center py-10 bg-gray-50 dark:bg-gray-900 rounded-xl border border-dashed border-gray-300 dark:border-gray-700">
                    <Search className="mx-auto h-12 w-12 text-gray-400 dark:text-gray-600 mb-3" />
                    <p className="text-gray-600 dark:text-gray-400">
                      No se encontraron preguntas en esta categoría
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setActiveCategory("all")}
                      className="mt-4 border-blue-200 dark:border-blue-800 text-blue-600 dark:text-blue-400"
                    >
                      Ver todas las preguntas
                    </Button>
                  </div>
                )}
              </Accordion>
            </div>
          </div>

          {/* Contact CTA con efectos visuales mejorados */}
          <div className="mt-20 text-center relative">
            <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-gradient-to-r from-blue-500/10 to-purple-500/10 dark:from-blue-700/10 dark:to-purple-700/10 rounded-full blur-3xl"></div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-950/60 dark:to-indigo-950/60 backdrop-blur-sm rounded-2xl p-8 md:p-10 border border-blue-100 dark:border-blue-900 shadow-lg hover:shadow-xl transition-all duration-500 relative overflow-hidden">
              <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-blue-200/30 dark:bg-blue-800/20 rounded-full blur-2xl"></div>

              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4 relative z-10">
                ¿No encontraste la respuesta que buscabas?
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto relative z-10">
                Nuestro equipo está listo para resolver todas tus dudas sobre la
                digitalización de tu botillería. Conversemos sin compromiso.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
                <a
                  href="#contacto"
                  className="group inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 dark:from-blue-600 dark:to-blue-800 dark:hover:from-blue-500 dark:hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 w-full sm:w-auto"
                >
                  Agenda una consulta gratuita
                  <ChevronRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href="https://wa.me/56912345678?text=Hola,%20tengo%20preguntas%20sobre%20BCLoud"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center justify-center px-8 py-3 text-base font-medium rounded-xl text-blue-600 dark:text-blue-400 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-all duration-300 border border-blue-200 dark:border-blue-800 shadow-sm hover:shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 w-full sm:w-auto"
                >
                  Escribir por WhatsApp
                  <ChevronRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
