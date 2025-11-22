import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bcloud.shop";

  return {
    name: "BCLoud - Digitaliza tu botillería en minutos",
    short_name: "BCLoud",
    description:
      "Transforma tu botillería en una tienda online moderna. Catálogo digital, pagos chilenos (Webpay, Flow), retiro con QR y reportes automáticos. Setup en 15 minutos.",
    start_url: "/",
    display: "standalone",
    orientation: "portrait",
    background_color: "#ffffff",
    theme_color: "#2563eb",
    scope: "/",
    lang: "es-CL",
    dir: "ltr",
    categories: ["business", "productivity", "shopping"],
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
        purpose: "any",
      },
      {
        src: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "maskable",
      },
      {
        src: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "maskable",
      },
    ],
    screenshots: [
      {
        src: "/screenshot-wide.png",
        sizes: "1280x720",
        type: "image/png",
        form_factor: "wide",
        label: "BCLoud Dashboard",
      },
      {
        src: "/screenshot-narrow.png",
        sizes: "750x1334",
        type: "image/png",
        form_factor: "narrow",
        label: "BCLoud Mobile",
      },
    ],
    shortcuts: [
      {
        name: "Crear tienda",
        short_name: "Crear",
        description: "Crea tu tienda online en minutos",
        url: "/#planes",
        icons: [{ src: "/icon-192.png", sizes: "192x192" }],
      },
    ],
  };
}
