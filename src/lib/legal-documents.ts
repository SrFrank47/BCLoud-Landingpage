export type LegalSlug = "cookies" | "terms" | "privacy";

export interface LegalSection {
  heading: string;
  paragraphs: string[];
}

export interface LegalDocument {
  slug: LegalSlug;
  title: string;
  summary: string;
  updatedAt: string;
  sections: LegalSection[];
}

const LEGAL_DOCUMENTS: Record<LegalSlug, LegalDocument> = {
  cookies: {
    slug: "cookies",
    title: "Política de Cookies",
    summary:
      "Explicamos cómo utilizamos cookies y tecnologías similares para ofrecer la mejor experiencia posible.",
    updatedAt: "2025-01-05",
    sections: [
      {
        heading: "¿Qué son las cookies?",
        paragraphs: [
          "Las cookies son pequeños archivos de texto que un sitio web almacena en tu dispositivo para recordar tus preferencias, reconocer tu sesión y analizar la manera en que navegas por nuestras páginas.",
          "También utilizamos tecnologías similares, como píxeles o almacenamiento local, para cumplir finalidades estadísticas y de personalización.",
        ],
      },
      {
        heading: "Tipos de cookies que usamos",
        paragraphs: [
          "Cookies esenciales: permiten el funcionamiento básico de la plataforma y la seguridad de tu cuenta.",
          "Cookies de análisis: nos ayudan a medir el uso del sitio y detectar oportunidades de mejora.",
          "Cookies de marketing: se emplean para personalizar campañas y medir la efectividad de nuestras comunicaciones.",
        ],
      },
      {
        heading: "Cómo gestionar tus preferencias",
        paragraphs: [
          "Puedes aceptar, rechazar o personalizar el uso de cookies desde el banner de consentimiento o ajustando los permisos en tu navegador.",
          "Si desactivas ciertas cookies, es posible que algunas funcionalidades de BCLoud no se muestren correctamente.",
        ],
      },
      {
        heading: "Actualizaciones",
        paragraphs: [
          "Revisamos esta política periódicamente para reflejar cambios regulatorios o nuevos servicios. Publicaremos la fecha de la última actualización en la parte superior de este documento.",
        ],
      },
    ],
  },
  terms: {
    slug: "terms",
    title: "Términos y Condiciones de Uso",
    summary:
      "Condiciones que regulan la utilización de la plataforma BCLoud y los servicios asociados al software para botillerías.",
    updatedAt: "2025-01-05",
    sections: [
      {
        heading: "Aceptación de los términos",
        paragraphs: [
          "Al crear una cuenta o utilizar los servicios de BCLoud aceptas estos términos y te comprometes a cumplir la normativa vigente en Chile.",
          "Si estás contratando en nombre de una empresa, declaras contar con las facultades suficientes para obligarla en estos términos.",
        ],
      },
      {
        heading: "Servicios disponibles",
        paragraphs: [
          "Ofrecemos herramientas de catálogo digital, pagos locales, retiro en tienda con códigos QR, reportes y módulos adicionales según el plan que elijas.",
          "Podemos introducir nuevas funcionalidades o realizar mejoras continuas sin previo aviso, siempre respetando las obligaciones contractuales vigentes.",
        ],
      },
      {
        heading: "Obligaciones del usuario",
        paragraphs: [
          "Debes proporcionar información veraz, mantener tus credenciales seguras y utilizar la plataforma conforme a la legislación aplicable.",
          "No está permitido realizar ingeniería inversa, usar la plataforma con fines ilícitos ni infringir derechos de terceros.",
        ],
      },
      {
        heading: "Limitación de responsabilidad",
        paragraphs: [
          "BCLoud realiza esfuerzos razonables para garantizar la disponibilidad del servicio. No obstante, no nos responsabilizamos por interrupciones derivadas de terceros proveedores, eventos de fuerza mayor o configuraciones externas.",
          "En ningún caso seremos responsables por daños indirectos o lucro cesante.",
        ],
      },
      {
        heading: "Vigencia y terminación",
        paragraphs: [
          "Los términos se aplican durante todo el tiempo en que mantengas una cuenta activa. Puedes solicitar la cancelación cuando lo estimes pertinente.",
          "Nos reservamos el derecho de suspender o finalizar tu acceso ante incumplimientos graves o uso fraudulento de la plataforma.",
        ],
      },
    ],
  },
  privacy: {
    slug: "privacy",
    title: "Política de Privacidad",
    summary:
      "Detalle del tratamiento de datos personales que realizamos para prestar el servicio BCLoud y cumplir con la normativa chilena.",
    updatedAt: "2025-01-05",
    sections: [
      {
        heading: "Datos que recopilamos",
        paragraphs: [
          "Recopilamos datos de contacto, información comercial de tu botillería y métricas de uso necesarias para brindarte soporte y analizar el rendimiento del negocio.",
          "También podemos recibir datos de terceros proveedores de pagos y logística cuando sea necesario para completar integraciones.",
        ],
      },
      {
        heading: "Finalidades del tratamiento",
        paragraphs: [
          "Prestación del servicio, soporte técnico, facturación, comunicaciones comerciales autorizadas y mejora continua del producto.",
          "Solo utilizaremos tus datos para finalidades compatibles con el servicio contratado y obteniendo los consentimientos necesarios.",
        ],
      },
      {
        heading: "Compartición de datos",
        paragraphs: [
          "Compartimos información con proveedores tecnológicos ubicados en la Unión Europea y Estados Unidos bajo cláusulas contractuales que garantizan su protección.",
          "No vendemos tus datos personales. En caso de ser requeridos por autoridades competentes, cumpliremos con las obligaciones legales correspondientes.",
        ],
      },
      {
        heading: "Derechos de los titulares",
        paragraphs: [
          "Puedes ejercer los derechos de acceso, rectificación, cancelación y oposición enviándonos un correo a privacidad@bcloud.shop.",
          "Responderemos a tus solicitudes dentro de plazos razonables y siempre conforme a la Ley 19.628 y regulaciones que la complementen.",
        ],
      },
      {
        heading: "Medidas de seguridad",
        paragraphs: [
          "Implementamos controles técnicos y organizativos como cifrado en tránsito, monitoreo y autenticación multifactor para proteger tu información.",
          "En caso de detectar un incidente de seguridad relevante, te notificaremos oportunamente junto con los pasos de mitigación.",
        ],
      },
    ],
  },
};

export const getLegalDocument = (slug: string): LegalDocument | undefined => {
  return LEGAL_DOCUMENTS[slug as LegalSlug];
};

export const getAllLegalDocuments = (): LegalDocument[] => {
  return Object.values(LEGAL_DOCUMENTS);
};

export const legalDocumentExists = (slug: string): slug is LegalSlug => {
  return Boolean(LEGAL_DOCUMENTS[slug as LegalSlug]);
};
