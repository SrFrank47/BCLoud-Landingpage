import { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://bcloud.shop";
  const now = new Date();

  return [
    {
      url: baseUrl,
      lastModified: now,
      changeFrequency: "daily",
      priority: 1,
      alternates: {
        languages: {
          es: baseUrl,
          "es-CL": baseUrl,
        },
      },
    },
    {
      url: `${baseUrl}/terminos`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: {
        languages: {
          es: `${baseUrl}/terminos`,
          "es-CL": `${baseUrl}/terminos`,
        },
      },
    },
    {
      url: `${baseUrl}/privacidad`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.5,
      alternates: {
        languages: {
          es: `${baseUrl}/privacidad`,
          "es-CL": `${baseUrl}/privacidad`,
        },
      },
    },
    {
      url: `${baseUrl}/cookies`,
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.3,
      alternates: {
        languages: {
          es: `${baseUrl}/cookies`,
          "es-CL": `${baseUrl}/cookies`,
        },
      },
    },
    {
      url: `${baseUrl}/register-success`,
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.7,
      alternates: {
        languages: {
          es: `${baseUrl}/register-success`,
          "es-CL": `${baseUrl}/register-success`,
        },
      },
    },
  ];
}
