"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Cookie,
  Shield,
  X,
  Settings,
  ChevronDown,
  ChevronUp,
  Info,
} from "lucide-react";
import { useConsent } from "@/hooks/useConsent";

export default function CookieBanner() {
  const { hasConsent, showBanner, acceptCookies, rejectCookies } = useConsent();
  const [showDetails, setShowDetails] = useState(false);
  const [preferences, setPreferences] = useState({
    essential: true, // Always true, can't be disabled
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    // Load analytics scripts based on consent
    if (hasConsent === true) {
      loadAnalytics();
      loadMetaPixel();
    }
  }, [hasConsent]);

  const loadAnalytics = () => {
    // Google Analytics 4
    if (
      typeof window !== "undefined" &&
      !window.document.querySelector("#gtag-script")
    ) {
      const script = document.createElement("script");
      script.id = "gtag-script";
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${
        process.env.NEXT_PUBLIC_GA_ID || "G-XXXXXXXXXX"
      }`;
      document.head.appendChild(script);

      script.onload = () => {
        const gtag = (window as { gtag?: (...args: unknown[]) => void }).gtag;
        if (gtag) {
          gtag("consent", "update", {
            analytics_storage: "granted",
            ad_storage: "granted",
          });

          gtag("config", process.env.NEXT_PUBLIC_GA_ID || "G-XXXXXXXXXX", {
            page_title: document.title,
            page_location: window.location.href,
          });
        }
      };
    }
  };

  const loadMetaPixel = () => {
    // Meta Pixel
    if (
      typeof window !== "undefined" &&
      !window.document.querySelector("#meta-pixel-script")
    ) {
      const script = document.createElement("script");
      script.id = "meta-pixel-script";
      script.innerHTML = `
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${
          process.env.NEXT_PUBLIC_META_PIXEL_ID || "YOUR_PIXEL_ID"
        }');
        fbq('track', 'PageView');
      `;
      document.head.appendChild(script);
    }
  };

  const handleAcceptAll = () => {
    setPreferences({
      essential: true,
      analytics: true,
      marketing: true,
    });
    acceptCookies();

    // Update gtag consent
    const gtag = (window as { gtag?: (...args: unknown[]) => void }).gtag;
    if (gtag) {
      gtag("consent", "update", {
        analytics_storage: "granted",
        ad_storage: "granted",
      });
    }
  };

  const handleRejectAll = () => {
    setPreferences({
      essential: true,
      analytics: false,
      marketing: false,
    });
    rejectCookies();

    // Update gtag consent
    const gtag = (window as { gtag?: (...args: unknown[]) => void }).gtag;
    if (gtag) {
      gtag("consent", "update", {
        analytics_storage: "denied",
        ad_storage: "denied",
      });
    }
  };

  const handleSavePreferences = () => {
    if (preferences.analytics || preferences.marketing) {
      acceptCookies();
    } else {
      rejectCookies();
    }

    // Update gtag consent based on preferences
    const gtag = (window as { gtag?: (...args: unknown[]) => void }).gtag;
    if (gtag) {
      gtag("consent", "update", {
        analytics_storage: preferences.analytics ? "granted" : "denied",
        ad_storage: preferences.marketing ? "granted" : "denied",
      });
    }
  };

  const togglePreference = (key: keyof typeof preferences) => {
    if (key === "essential") return; // Essential cookies can't be disabled

    setPreferences((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  if (!showBanner) {
    return null;
  }

  const cookieTypes = [
    {
      id: "essential",
      name: "Cookies Esenciales",
      description:
        "Necesarias para el funcionamiento básico del sitio web. No se pueden desactivar.",
      enabled: preferences.essential,
      required: true,
    },
    {
      id: "analytics",
      name: "Cookies de Análisis",
      description:
        "Nos ayudan a entender cómo los usuarios interactúan con nuestro sitio web.",
      enabled: preferences.analytics,
      required: false,
    },
    {
      id: "marketing",
      name: "Cookies de Marketing",
      description:
        "Se utilizan para mostrar publicidad relevante y medir la efectividad de las campañas.",
      enabled: preferences.marketing,
      required: false,
    },
  ];

  const detailsSectionId = "cookie-preferences-panel";

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6">
      <div className="mx-auto max-w-5xl">
        <div className="relative">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-3xl bg-gradient-to-br from-blue-500/20 via-blue-500/10 to-indigo-500/20 blur-[60px] opacity-80 dark:from-blue-600/25 dark:via-indigo-500/20 dark:to-blue-500/10"
          />
          <Card className="relative overflow-hidden rounded-3xl border border-blue-100/70 bg-white/90 shadow-[0_35px_80px_-40px_rgba(37,99,235,0.45)] backdrop-blur-xl dark:border-blue-500/25 dark:bg-gray-950/85 dark:shadow-[0_45px_90px_-50px_rgba(59,130,246,0.55)]">
            <CardContent className="p-0">
              {/* Main banner content */}
              <div className="p-6 sm:p-8">
                <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6">
                  <div className="flex items-start gap-4 flex-1">
                    <div className="p-3 rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/20 dark:text-blue-300">
                      <Cookie className="h-6 w-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-col gap-2">
                        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-blue-100/60 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700 dark:bg-blue-500/20 dark:text-blue-200">
                          <Shield className="h-3.5 w-3.5" />
                          Preferencias de privacidad
                        </span>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                          🍪 Respetamos tu privacidad
                        </h3>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-gray-600 dark:text-gray-300">
                        Utilizamos cookies para ofrecerte la mejor experiencia
                        en BCLoud. Controla qué datos compartes y actualiza tus
                        preferencias cuando quieras.
                      </p>
                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        <button
                          onClick={() => setShowDetails(!showDetails)}
                          aria-expanded={showDetails}
                          aria-controls={detailsSectionId}
                          className="flex items-center gap-2 text-sm font-medium text-blue-600 transition-colors hover:text-blue-700 dark:text-blue-300 dark:hover:text-blue-200"
                        >
                          <Settings className="h-4 w-4" />
                          Personalizar cookies
                          {showDetails ? (
                            <ChevronUp className="h-4 w-4" />
                          ) : (
                            <ChevronDown className="h-4 w-4" />
                          )}
                        </button>
                        <a
                          href="/cookies"
                          className="flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-800 dark:text-gray-400 dark:hover:text-gray-200"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <Info className="h-4 w-4" />
                          Política de cookies
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Action buttons */}
                  <div className="flex w-full min-w-0 flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:w-auto lg:min-w-[320px]">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleRejectAll}
                      className="flex items-center justify-center gap-2 border border-gray-200 bg-white/60 text-gray-800 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900/60 dark:text-gray-100 dark:hover:bg-gray-800"
                    >
                      <X className="h-4 w-4" />
                      Solo esenciales
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleAcceptAll}
                      className="flex items-center justify-center gap-2 bg-blue-600 text-white shadow-md transition-all hover:bg-blue-700 hover:shadow-lg dark:bg-blue-500 dark:hover:bg-blue-400"
                    >
                      <Shield className="h-4 w-4" />
                      Aceptar todas
                    </Button>
                  </div>
                </div>
              </div>

              {/* Detailed preferences */}
              {showDetails && (
                <div
                  id={detailsSectionId}
                  className="border-t border-gray-200 bg-gray-50/70 p-6 sm:p-8 transition-colors dark:border-gray-800 dark:bg-gray-900/70"
                >
                  <h4 className="text-base font-semibold text-gray-900 dark:text-white">
                    Gestiona tus preferencias
                  </h4>
                  <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                    Activa solo las cookies que aporten a tu experiencia.
                    Guardaremos tus cambios inmediatamente.
                  </p>
                  <div className="mt-6 grid gap-4">
                    {cookieTypes.map((cookieType) => (
                      <div
                        key={cookieType.id}
                        className="flex items-start justify-between gap-4 rounded-2xl border border-gray-200/80 bg-white/80 p-4 transition-colors hover:border-blue-200 hover:bg-blue-50/40 dark:border-gray-700 dark:bg-gray-900/70 dark:hover:border-blue-500/40 dark:hover:bg-blue-500/10"
                      >
                        <div className="flex-1">
                          <div className="mb-1 flex items-center gap-2">
                            <h5 className="font-medium text-gray-900 dark:text-white">
                              {cookieType.name}
                            </h5>
                            {cookieType.required && (
                              <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-medium text-blue-700 dark:bg-blue-500/30 dark:text-blue-100">
                                Requerido
                              </span>
                            )}
                          </div>
                          <p className="text-sm text-gray-600 dark:text-gray-300">
                            {cookieType.description}
                          </p>
                        </div>
                        <div className="flex items-center">
                          <button
                            onClick={() =>
                              togglePreference(
                                cookieType.id as keyof typeof preferences
                              )
                            }
                            disabled={cookieType.required}
                            className={`
                              relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white dark:focus:ring-offset-gray-950
                              ${
                                cookieType.enabled
                                  ? "bg-blue-600 dark:bg-blue-500"
                                  : "bg-gray-200 dark:bg-gray-700"
                              }
                              ${
                                cookieType.required
                                  ? "cursor-not-allowed opacity-50"
                                  : "cursor-pointer"
                              }
                            `}
                          >
                            <span
                              className={`
                                inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow-sm
                                ${
                                  cookieType.enabled
                                    ? "translate-x-6"
                                    : "translate-x-1"
                                }
                              `}
                            />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 flex flex-col justify-end gap-3 sm:flex-row">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowDetails(false)}
                      className="flex items-center gap-2 border border-gray-200 bg-white/60 text-gray-800 transition-colors hover:bg-gray-100 dark:border-gray-700 dark:bg-gray-900/60 dark:text-gray-100 dark:hover:bg-gray-800"
                    >
                      Cancelar
                    </Button>
                    <Button
                      size="sm"
                      onClick={handleSavePreferences}
                      className="flex items-center gap-2 bg-blue-600 text-white transition-colors hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-400"
                    >
                      <Shield className="h-4 w-4" />
                      Guardar preferencias
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
