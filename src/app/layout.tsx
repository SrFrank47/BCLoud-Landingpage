import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import "./theme-colors.css";
import "./animations.css";
import { generateStructuredData } from "@/lib/utils";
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
    "Transforma tu botillería en una tienda online moderna. Catálogo digital, pagos chilenos (Webpay, Flow), retiro con QR y reportes automáticos. ¡Prueba gratis!",
  keywords: [
    "botillería digital",
    "e-commerce chile",
    "pos botillería",
    "ventas online alcohol",
    "webpay botillería",
    "digitalización minimarket",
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
      "Transforma tu botillería en una tienda online moderna. Catálogo digital, pagos chilenos (Webpay, Flow), retiro con QR y reportes automáticos.",
    siteName: "BCLoud",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "BCLoud - Digitalización para botillerías",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BCLoud - Digitaliza tu botillería en minutos",
    description:
      "Transforma tu botillería en una tienda online moderna. Catálogo digital, pagos chilenos, retiro con QR.",
    images: ["/twitter-image.jpg"],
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
  },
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
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "CLP",
    priceValidUntil: "2025-12-31",
  },
  featureList: [
    "Catálogo digital",
    "Pagos Webpay y Flow",
    "Retiro con código QR",
    "Reportes automáticos",
    "Multi-tienda",
  ],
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
