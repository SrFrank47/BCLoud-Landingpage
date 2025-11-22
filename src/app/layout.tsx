import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./theme-colors.css";
import "./animations.css";
import { generateStructuredData } from "@/lib/utils";
import {
  generateWebSiteStructuredData,
  generateLocalBusinessStructuredData,
} from "@/lib/seo";
import Script from "next/script";
import { AccessibilityProvider } from "@/contexts/AccessibilityContext";
import AccessibilityButton from "@/components/ui/AccessibilityButton";
import { ThemeProvider } from "@/contexts/ThemeContext";
import ThemeToggle from "@/components/ui/ThemeToggle";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "BCLoud - Digitaliza tu botillería en minutos",
    template: "%s | BCLoud",
  },
  description:
    "BCLoud: La plataforma SaaS líder para digitalizar botillerías en Chile. Catálogo digital, pagos Webpay y Flow, retiro con QR, reportes automáticos y más. Setup en 15 minutos. Plan Freemium gratuito disponible.",
  keywords: [
    "botillería digital",
    "e-commerce chile",
    "pos botillería",
    "ventas online alcohol",
    "webpay botillería",
    "digitalización minimarket",
    "tienda online botillería",
    "sistema pos chile",
    "ecommerce botillería",
    "venta online licores",
    "plataforma ecommerce chile",
    "software botillería",
    "gestión botillería online",
    "pagos online chile",
    "retiro con qr",
    "código qr botillería",
    "inventario botillería",
    "reportes ventas botillería",
    "minimarket digital",
    "licorería online",
  ],
  authors: [{ name: "BCLoud" }],
  creator: "BCLoud",
  publisher: "BCLoud",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL || "https://bcloud.shop"
  ),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_CL",
    url: "/",
    title: "BCLoud - Digitaliza tu botillería en minutos",
    description:
      "Transforma tu botillería en una tienda online moderna. Catálogo digital, pagos chilenos (Webpay, Flow), retiro con QR y reportes automáticos. Setup en 15 minutos. Plan Freemium gratuito.",
    siteName: "BCLoud",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BCLoud - Plataforma SaaS para digitalizar botillerías en Chile",
        type: "image/jpeg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BCLoud - Digitaliza tu botillería en minutos",
    description:
      "Transforma tu botillería en una tienda online moderna. Catálogo digital, pagos chilenos (Webpay, Flow), retiro con QR y reportes automáticos. Setup en 15 minutos.",
    images: ["/twitter-image.jpg"],
    creator: "@bcloud",
    site: "@bcloud",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
    nocache: false,
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GOOGLE_VERIFICATION,
    yandex: process.env.NEXT_PUBLIC_YANDEX_VERIFICATION,
    yahoo: process.env.NEXT_PUBLIC_YAHOO_VERIFICATION,
  },
  category: "Technology",
  classification: "Business Software",
};

const organizationStructuredData = generateStructuredData("Organization", {
  name: "BCLoud",
  url: "https://bcloud.shop",
  logo: "https://bcloud.shop/logo.png",
  description:
    "Plataforma SaaS para digitalizar botillerías y minimarkets en Chile",
  address: {
    "@type": "PostalAddress",
    addressCountry: "CL",
  },
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "sales",
    url: "https://bcloud.shop/contacto",
  },
});

const softwareStructuredData = generateStructuredData("SoftwareApplication", {
  name: "BCLoud",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web Browser",
  offers: [
    {
      "@type": "Offer",
      name: "Plan Freemium",
      price: "0",
      priceCurrency: "CLP",
      priceValidUntil: "2025-12-31",
      availability: "https://schema.org/InStock",
      url: "https://bcloud.shop",
    },
    {
      "@type": "Offer",
      name: "Plan Pro",
      price: "29990",
      priceCurrency: "CLP",
      priceValidUntil: "2025-12-31",
      availability: "https://schema.org/InStock",
      url: "https://bcloud.shop",
    },
    {
      "@type": "Offer",
      name: "Plan Business",
      price: "59990",
      priceCurrency: "CLP",
      priceValidUntil: "2025-12-31",
      availability: "https://schema.org/InStock",
      url: "https://bcloud.shop",
    },
  ],
  featureList: [
    "Catálogo digital de productos",
    "Pagos Webpay y Flow",
    "Retiro con código QR",
    "Reportes automáticos de ventas",
    "Multi-tienda y sucursales",
    "Gestión de inventario",
    "Integración con delivery",
    "Cupones y promociones",
    "Analítica de ventas",
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.8",
    reviewCount: "150",
    bestRating: "5",
    worstRating: "1",
  },
  applicationSubCategory: "E-commerce Platform",
  browserRequirements: "Requires JavaScript. Requires HTML5.",
  softwareVersion: "2.0",
  releaseNotes: "Plataforma SaaS para digitalización de botillerías",
});

const breadcrumbStructuredData = generateStructuredData("BreadcrumbList", {
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Inicio",
      item: "https://bcloud.shop",
    },
  ],
});

const serviceStructuredData = generateStructuredData("Service", {
  name: "BCLoud - Digitalización de Botillerías",
  description:
    "Plataforma SaaS completa para digitalizar botillerías y minimarkets en Chile. Incluye catálogo digital, pagos online, retiro con QR y reportes automáticos.",
  provider: {
    "@type": "Organization",
    name: "BCLoud",
    url: "https://bcloud.shop",
  },
  areaServed: {
    "@type": "Country",
    name: "Chile",
  },
  serviceType: "SaaS Platform",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "CLP",
    availability: "https://schema.org/InStock",
  },
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es-CL" className="scroll-smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: organizationStructuredData }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: softwareStructuredData }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: breadcrumbStructuredData }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serviceStructuredData }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateWebSiteStructuredData()),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(generateLocalBusinessStructuredData()),
          }}
        />
        <link
          rel="canonical"
          href={process.env.NEXT_PUBLIC_SITE_URL || "https://bcloud.shop"}
        />
        <meta name="geo.region" content="CL" />
        <meta name="geo.placename" content="Chile" />
        <meta name="language" content="Spanish" />
        <meta name="coverage" content="Worldwide" />
        <meta name="distribution" content="Global" />
        <meta name="rating" content="General" />
        <meta name="revisit-after" content="1 day" />
        <meta name="expires" content="never" />
        <meta name="target" content="all" />
        <meta name="audience" content="all" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function () {
                var ATTRIBUTE = "bis_skin_checked";
                var cleanup = function (root) {
                  if (!root || !root.querySelectorAll) return;
                  root.querySelectorAll("[" + ATTRIBUTE + "]").forEach(function (node) {
                    node.removeAttribute(ATTRIBUTE);
                  });
                };

                // Remove attributes that are already present when this script runs.
                cleanup(document);

                // Ensure future injections are removed immediately before React hydrates.
                try {
                  new MutationObserver(function (mutations) {
                    for (var i = 0; i < mutations.length; i++) {
                      var mutation = mutations[i];
                      if (mutation.type === "attributes" && mutation.attributeName === ATTRIBUTE) {
                        mutation.target.removeAttribute(ATTRIBUTE);
                      } else if (mutation.type === "childList" && mutation.addedNodes) {
                        mutation.addedNodes.forEach(function (node) {
                          if (node.nodeType === 1) {
                            cleanup(node);
                          }
                        });
                      }
                    }
                  }).observe(document.documentElement, {
                    attributes: true,
                    attributeFilter: [ATTRIBUTE],
                    subtree: true,
                    childList: true,
                  });
                } catch (error) {
                  // Observer not supported; best-effort cleanup already done.
                }
              })();
            `,
          }}
        />
      </head>
      <body
        className={`${inter.variable} font-sans antialiased bg-background text-foreground`}
        suppressHydrationWarning={true}
      >
        <ThemeProvider>
          <AccessibilityProvider>
            <div className="fixed top-4 right-4 z-50">
              <ThemeToggle />
            </div>
            <div className="min-h-screen transition-colors duration-300">
              {children}
            </div>
            <AccessibilityButton />
          </AccessibilityProvider>
        </ThemeProvider>

        {/* Consent-based analytics loading will be handled by individual components */}
        <Script
          id="gtm-base"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('consent', 'default', {
                'analytics_storage': 'denied',
                'ad_storage': 'denied',
                'functionality_storage': 'granted',
                'security_storage': 'granted'
              });
            `,
          }}
        />
      </body>
    </html>
  );
}
