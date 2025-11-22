/**
 * SEO Configuration and Utilities
 */

export const siteConfig = {
  name: "BCLoud",
  title: "BCLoud - Digitaliza tu botillería en minutos",
  description:
    "BCLoud: La plataforma SaaS líder para digitalizar botillerías en Chile. Catálogo digital, pagos Webpay y Flow, retiro con QR, reportes automáticos y más. Setup en 15 minutos. Plan Freemium gratuito disponible.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://bcloud.shop",
  ogImage: "/og-image.jpg",
  twitterImage: "/twitter-image.jpg",
  locale: "es_CL",
  type: "website",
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
  author: {
    name: "BCLoud",
    url: "https://bcloud.shop",
  },
  social: {
    twitter: "@bcloud",
    facebook: "bcloud",
    linkedin: "bcloud",
  },
  contact: {
    email: "soporte@bcloud.shop",
    phone: "+56912345678",
  },
};

/**
 * Generate canonical URL
 */
export function getCanonicalUrl(path: string = ""): string {
  const baseUrl = siteConfig.url.replace(/\/$/, "");
  const cleanPath = path.startsWith("/") ? path : `/${path}`;
  return `${baseUrl}${cleanPath}`;
}

/**
 * Generate Open Graph URL
 */
export function getOgUrl(path: string = ""): string {
  return getCanonicalUrl(path);
}

/**
 * Generate structured data for WebSite
 */
export function generateWebSiteStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/buscar?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

/**
 * Generate structured data for LocalBusiness (if applicable)
 */
export function generateLocalBusinessStructuredData() {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    address: {
      "@type": "PostalAddress",
      addressCountry: "CL",
    },
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer service",
      email: siteConfig.contact.email,
      telephone: siteConfig.contact.phone,
      availableLanguage: ["Spanish"],
    },
    areaServed: {
      "@type": "Country",
      name: "Chile",
    },
  };
}
