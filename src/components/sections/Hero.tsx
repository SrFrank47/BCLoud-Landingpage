"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { useRef, useEffect } from "react";
import {
  ArrowRight,
  Play,
  Users,
  Clock,
  TrendingUp,
  Shield,
} from "lucide-react";
import { generateWhatsAppLink } from "@/lib/utils";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import {
  useGSAP,
  fadeInUp,
  staggerAnimation,
  areAnimationsDisabled,
} from "@/hooks/useGSAP";

const socialProofStats = [
  { label: "Botillerías activas", value: "150+", icon: Users },
  { label: "Setup promedio", value: "15 min", icon: Clock },
  { label: "Uptime garantizado", value: "99.9%", icon: Shield },
  { label: "Crecimiento ventas", value: "+40%", icon: TrendingUp },
];

const trustedLogos = [
  "Botillería El Rincón",
  "Minimarket Central",
  "Licores del Valle",
  "Express Market",
  "La Esquina",
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const { animationsEnabled } = useAccessibility();

  useGSAP();

  useEffect(() => {
    const animationsDisabled = !animationsEnabled || areAnimationsDisabled();

    // Fallback timeout - ensure elements are visible after 3 seconds regardless
    const fallbackTimeout = setTimeout(() => {
      console.log("Hero: Applying fallback visibility");
      const elements = [
        titleRef.current,
        subtitleRef.current,
        ctaRef.current,
        dashboardRef.current,
      ];
      elements.forEach((el) => {
        if (el) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0px)";
          el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
        }
      });

      if (statsRef.current) {
        const statCards = Array.from(
          statsRef.current.querySelectorAll(".stat-card")
        );
        statCards.forEach((card) => {
          (card as HTMLElement).style.opacity = "1";
          (card as HTMLElement).style.transform = "translateY(0px)";
          (card as HTMLElement).style.transition =
            "opacity 0.6s ease, transform 0.6s ease";
        });
      }
    }, 3000);

    if (!animationsDisabled && sectionRef.current) {
      // Wait for GSAP to be fully loaded
      const initAnimations = () => {
        try {
          console.log("Hero: Starting GSAP animations");
          // Hero animations
          if (titleRef.current) fadeInUp(titleRef.current, 0.2);
          if (subtitleRef.current) fadeInUp(subtitleRef.current, 0.4);
          if (ctaRef.current) fadeInUp(ctaRef.current, 0.6);
          if (dashboardRef.current) fadeInUp(dashboardRef.current, 0.8);
          if (statsRef.current) {
            const statCards = Array.from(
              statsRef.current.querySelectorAll(".stat-card")
            );
            staggerAnimation(statCards, 0.1);
          }

          // Clear fallback timeout since animations started successfully
          clearTimeout(fallbackTimeout);
        } catch (error) {
          console.warn("GSAP animations failed, using fallback:", error);
          // Trigger fallback immediately if GSAP fails
          clearTimeout(fallbackTimeout);
          const elements = [
            titleRef.current,
            subtitleRef.current,
            ctaRef.current,
            dashboardRef.current,
          ];
          elements.forEach((el) => {
            if (el) {
              el.style.opacity = "1";
              el.style.transform = "translateY(0px)";
              el.style.transition = "opacity 0.5s ease, transform 0.5s ease";
            }
          });

          if (statsRef.current) {
            const statCards = Array.from(
              statsRef.current.querySelectorAll(".stat-card")
            );
            statCards.forEach((card) => {
              (card as HTMLElement).style.opacity = "1";
              (card as HTMLElement).style.transform = "translateY(0px)";
              (card as HTMLElement).style.transition =
                "opacity 0.6s ease, transform 0.6s ease";
            });
          }
        }
      };

      // Try to start animations, with progressive delays to ensure GSAP is loaded
      setTimeout(initAnimations, 100);
    } else {
      // Immediate fallback when animations are disabled
      console.log("Hero: Using reduced motion fallback");
      clearTimeout(fallbackTimeout);
      const elements = [
        titleRef.current,
        subtitleRef.current,
        ctaRef.current,
        dashboardRef.current,
      ];
      elements.forEach((el) => {
        if (el) {
          el.style.opacity = "1";
          el.style.transform = "translateY(0px)";
        }
      });

      if (statsRef.current) {
        const statCards = Array.from(
          statsRef.current.querySelectorAll(".stat-card")
        );
        statCards.forEach((card) => {
          (card as HTMLElement).style.opacity = "1";
          (card as HTMLElement).style.transform = "translateY(0px)";
        });
      }
    }

    return () => {
      clearTimeout(fallbackTimeout);
    };
  }, [animationsEnabled]);

  const whatsappMessage =
    "Hola, me interesa una demo personalizada de BCLoud para mi botillería. ¿Cuándo podríamos agendar una reunión?";
  const whatsappLink = generateWhatsAppLink("56912345678", whatsappMessage);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800 pt-16 pb-20 sm:pt-24 sm:pb-32"
      aria-labelledby="hero-title"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10" suppressHydrationWarning={true}>
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-full bg-gradient-to-r from-blue-100/50 to-indigo-100/50 dark:from-blue-900/20 dark:to-indigo-900/20 blur-3xl opacity-30" />
      </div>

      <div
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8"
        suppressHydrationWarning={true}
      >
        <div className="text-center" suppressHydrationWarning={true}>
          {/* Main headline */}
          <h1
            ref={titleRef}
            id="hero-title"
            className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl md:text-6xl lg:text-7xl animate-fade-in opacity-0 translate-y-8"
          >
            <span className="block">Digitaliza tu</span>
            <span className="block text-blue-600 dark:text-blue-400">
              botillería en minutos
            </span>
          </h1>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="mx-auto mt-6 max-w-3xl text-lg leading-8 text-gray-600 dark:text-gray-300 sm:text-xl animate-fade-in opacity-0 translate-y-6 delay-200"
          >
            Transforma tu negocio con un catálogo digital, pagos online con{" "}
            <strong className="text-gray-900 dark:text-white">
              Webpay y Flow
            </strong>
            , retiro con QR y reportes automáticos.{" "}
            <strong className="text-blue-600 dark:text-blue-400">
              Sin instalaciones complicadas.
            </strong>
          </p>

          {/* CTAs */}
          <div
            ref={ctaRef}
            className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in opacity-0 translate-y-4 delay-300"
            suppressHydrationWarning={true}
          >
            <Button
              size="lg"
              className="text-base px-8 py-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow"
              asChild
            >
              <Link href="#contacto" className="flex items-center gap-2">
                Prueba gratis ahora
                <ArrowRight className="h-5 w-5" />
              </Link>
            </Button>

            <Button
              variant="outline"
              size="lg"
              className="text-base px-8 py-6 rounded-xl border-2 hover:bg-gray-50 dark:hover:bg-gray-800 dark:border-gray-700"
              asChild
            >
              <Link
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2"
              >
                <Play className="h-5 w-5" />
                Ver demo (2 min)
              </Link>
            </Button>
          </div>

          {/* Social proof stats */}
          <div
            ref={statsRef}
            className="mt-16 grid grid-cols-2 gap-4 sm:grid-cols-4 lg:gap-8 animate-stagger"
            suppressHydrationWarning={true}
          >
            {socialProofStats.map((stat) => {
              const Icon = stat.icon;
              return (
                <div
                  key={stat.label}
                  className="stat-card bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow border border-gray-100 dark:border-gray-700"
                >
                  <div className="flex items-center justify-center w-12 h-12 mx-auto mb-4 bg-blue-100 dark:bg-blue-900/60 rounded-xl">
                    <Icon
                      className="h-6 w-6 text-blue-600 dark:text-blue-400"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Hero Image/Dashboard Preview */}
          <div
            ref={dashboardRef}
            className="mt-16 relative animate-fade-in opacity-0 translate-y-8 delay-500"
            suppressHydrationWarning={true}
          >
            <div
              className="relative mx-auto max-w-5xl"
              suppressHydrationWarning={true}
            >
              {/* Main dashboard mockup */}
              <div
                className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-2xl border border-gray-200 dark:border-gray-700 overflow-hidden"
                suppressHydrationWarning={true}
              >
                {/* Browser bar */}
                <div
                  className="bg-gray-50 dark:bg-gray-900 px-4 py-3 border-b border-gray-200 dark:border-gray-700"
                  suppressHydrationWarning={true}
                >
                  <div
                    className="flex items-center gap-2"
                    suppressHydrationWarning={true}
                  >
                    <div className="flex gap-1.5">
                      <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                      <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    </div>
                    <div className="ml-4 bg-white dark:bg-gray-700 rounded-lg px-3 py-1 text-sm text-gray-600 dark:text-gray-300 border dark:border-gray-600">
                      dashboard.bcloud.shop
                    </div>
                  </div>
                </div>

                {/* Dashboard content */}
                <div
                  className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-gray-800 dark:to-gray-900"
                  suppressHydrationWarning={true}
                >
                  {/* Top bar */}
                  <div
                    className="flex items-center justify-between mb-6"
                    suppressHydrationWarning={true}
                  >
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        Panel de Control - Botillería El Rincón
                      </h3>
                      <p
                        className="text-sm text-gray-600 dark:text-gray-300"
                        suppressHydrationWarning
                      >
                        Viernes, 26 Septiembre 2025
                      </p>
                    </div>
                    <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                      ● Online
                    </div>
                  </div>

                  {/* Stats cards */}
                  <div
                    className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6"
                    suppressHydrationWarning={true}
                  >
                    <div className="bg-white dark:bg-gray-700 rounded-lg p-4 shadow-sm border border-gray-100 dark:border-gray-600">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        $2.4M
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        Ventas del mes
                      </div>
                      <div className="text-xs text-green-600 dark:text-green-500 mt-1">
                        +24%
                      </div>
                    </div>
                    <div className="bg-white dark:bg-gray-700 rounded-lg p-4 shadow-sm border border-gray-100 dark:border-gray-600">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        1,247
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        Pedidos
                      </div>
                      <div className="text-xs text-green-600 dark:text-green-500 mt-1">
                        +18%
                      </div>
                    </div>
                    <div className="bg-white dark:bg-gray-700 rounded-lg p-4 shadow-sm border border-gray-100 dark:border-gray-600">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        892
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        Productos
                      </div>
                      <div className="text-xs text-blue-600 dark:text-blue-400 mt-1">
                        Activos
                      </div>
                    </div>
                    <div className="bg-white dark:bg-gray-700 rounded-lg p-4 shadow-sm border border-gray-100 dark:border-gray-600">
                      <div className="text-2xl font-bold text-gray-900 dark:text-white">
                        4.8
                      </div>
                      <div className="text-sm text-gray-600 dark:text-gray-300">
                        Rating
                      </div>
                      <div className="text-xs text-yellow-600 dark:text-yellow-500 mt-1">
                        ⭐⭐⭐⭐⭐
                      </div>
                    </div>
                  </div>

                  {/* Quick actions */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <button className="bg-blue-600 dark:bg-blue-700 text-white p-3 rounded-lg text-sm font-medium hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors">
                      Nuevo Producto
                    </button>
                    <button className="bg-white border border-gray-200 p-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                      Ver Pedidos
                    </button>
                    <button className="bg-white border border-gray-200 p-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                      Reportes
                    </button>
                    <button className="bg-white border border-gray-200 p-3 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors">
                      Inventario
                    </button>
                  </div>
                </div>
              </div>

              {/* Floating elements for visual interest */}
              <div
                className="absolute -top-4 -right-4 bg-green-100 text-green-800 px-3 py-2 rounded-lg text-sm font-medium shadow-lg"
                suppressHydrationWarning={true}
              >
                ✓ Pago recibido
              </div>
              <div
                className="absolute -bottom-4 -left-4 bg-blue-100 text-blue-800 px-3 py-2 rounded-lg text-sm font-medium shadow-lg"
                suppressHydrationWarning={true}
              >
                📱 Pedido móvil
              </div>
            </div>
          </div>

          {/* Trusted by section */}
          <div className="mt-20" suppressHydrationWarning={true}>
            <p className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide">
              Confían en nosotros
            </p>
            <div
              className="mt-6 flex flex-wrap items-center justify-center gap-x-8 gap-y-4 opacity-60"
              suppressHydrationWarning={true}
            >
              {trustedLogos.map((company) => (
                <div
                  key={company}
                  className="text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-700 px-4 py-2 rounded-lg shadow-sm border border-gray-200 dark:border-gray-600"
                >
                  {company}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
