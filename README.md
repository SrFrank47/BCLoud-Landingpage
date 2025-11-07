# BCLoud Landing Page 🚀

Landing page profesional para BCLoud, la plataforma SaaS líder para digitalizar botillerías y minimarkets en Chile.

## ✨ Características

- **Next.js 15** con App Router y TypeScript
- **Tailwind CSS 4** para estilos responsivos (móvil primero)
- **Shadcn/Radix UI** para componentes accesibles
- **GSAP** con ScrollTrigger para animaciones fluidas
- **React Hook Form + Zod** para validación de formularios
- **hCaptcha** para protección anti-spam
- **Google Analytics 4** con Consent Mode v2
- **Meta Pixel** para tracking de conversiones
- **Schema.org** para SEO avanzado
- **Accesibilidad WCAG 2.2 AA** completa

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 18+
- npm, yarn, pnpm o bun

### Instalación

1. **Clona el repositorio**

   ```bash
   git clone https://github.com/tu-usuario/bcloud-landing-page.git
   cd bcloud-landing-page
   ```

2. **Instala dependencias**

   ```bash
   npm install
   ```

3. **Configura variables de entorno**

   ```bash
   cp .env.example .env.local
   ```

   Edita `.env.local` con tus valores:

   ```env
   NEXT_PUBLIC_SITE_URL=https://bcloud.cl
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   NEXT_PUBLIC_META_PIXEL_ID=YOUR_PIXEL_ID
   NEXT_PUBLIC_HCAPTCHA_SITE_KEY=your-site-key
   HCAPTCHA_SECRET_KEY=your-secret-key
   ```

4. **Inicia el servidor de desarrollo**

   ```bash
   npm run dev
   ```

5. **Abre el navegador**

   Ve a [http://localhost:3000](http://localhost:3000)

## 📁 Estructura del Proyecto

```
src/
├── app/                    # App Router de Next.js
│   ├── api/               # API Routes
│   │   └── leads/         # Endpoint para formulario
│   ├── globals.css        # Estilos globales
│   ├── layout.tsx         # Layout principal + SEO
│   └── page.tsx           # Página principal
├── components/
│   ├── sections/          # Secciones de la landing
│   │   ├── Header.tsx     # Navegación principal
│   │   ├── Hero.tsx       # Sección hero con CTAs
│   │   ├── Benefits.tsx   # Beneficios del producto
│   │   ├── HowItWorks.tsx # Cómo funciona (3 pasos)
│   │   ├── TestimonialsAndSocialProof.tsx # Testimonios
│   │   ├── Pricing.tsx    # Planes y precios
│   │   ├── Integrations.tsx # Integraciones locales
│   │   ├── FAQ.tsx        # Preguntas frecuentes
│   │   ├── LeadForm.tsx   # Formulario de leads
│   │   ├── Footer.tsx     # Footer + aviso legal
│   │   └── CookieBanner.tsx # Banner de cookies
│   └── ui/                # Componentes Shadcn/UI
├── hooks/                 # Custom hooks
│   ├── useGSAP.ts        # Animaciones GSAP
│   └── useConsent.ts     # Gestión de cookies
├── lib/
│   └── utils.ts          # Utilidades generales
└── types/
    └── index.ts          # Tipos TypeScript
```

## ✏️ Personalización de Contenido

### 1. **Información de la empresa**

Edita `src/components/sections/Header.tsx` y `src/components/sections/Footer.tsx`:

- Logo y nombre de la marca
- Información de contacto
- Enlaces de redes sociales

### 2. **Sección Hero**

En `src/components/sections/Hero.tsx`:

- Título principal y subtítulo
- Propuesta de valor
- Estadísticas de social proof

### 3. **Beneficios del producto**

En `src/components/sections/Benefits.tsx`:

- Lista de beneficios
- Características específicas
- Íconos y descripciones

### 4. **Testimonios**

En `src/components/sections/TestimonialsAndSocialProof.tsx`:

- Agregar testimonios reales
- Métricas de éxito
- Fotos de clientes (opcional)

### 5. **Precios**

En `src/components/sections/Pricing.tsx`:

- Actualizar planes y precios
- Modificar características incluidas
- Cambiar CTAs de cada plan

### 6. **FAQ**

En `src/components/sections/FAQ.tsx`:

- Agregar/editar preguntas frecuentes
- Incluir respuestas detalladas
- Organizar por categorías

## 🎨 Personalización Visual

### Colores de marca

Edita `src/app/globals.css` para cambiar la paleta:

```css
:root {
  --primary: 220 100% 50%; /* Azul primario */
  --secondary: 210 40% 98%; /* Gris claro */
  /* ... más variables */
}
```

### Fuentes

En `src/app/layout.tsx`:

```tsx
import { YourFont } from "next/font/google";

const yourFont = YourFont({
  subsets: ["latin"],
  variable: "--font-custom",
});
```

## 🔧 Configuración de Analytics

### Google Analytics 4

1. Crea una propiedad GA4
2. Copia el ID de medición (G-XXXXXXXXXX)
3. Actualiza `.env.local`:
   ```env
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

### Meta Pixel

1. Crea un pixel en Meta Business
2. Copia el ID del pixel
3. Actualiza `.env.local`:
   ```env
   NEXT_PUBLIC_META_PIXEL_ID=YOUR_PIXEL_ID
   ```

### hCaptcha

1. Regístrate en [hCaptcha](https://www.hcaptcha.com/)
2. Crea un sitio web
3. Configura las claves:
   ```env
   NEXT_PUBLIC_HCAPTCHA_SITE_KEY=your-site-key
   HCAPTCHA_SECRET_KEY=your-secret-key
   ```

## 📱 Optimización y Performance

### Core Web Vitals

La landing está optimizada para:

- **LCP < 2.5s**: Imágenes optimizadas, lazy loading
- **FID < 100ms**: JavaScript mínimo, hidratación eficiente
- **CLS < 0.1**: Dimensiones definidas, fuentes optimizadas

### Accesibilidad (WCAG 2.2 AA)

- Navegación por teclado completa
- Contraste de color mínimo 4.5:1
- Etiquetas ARIA apropiadas
- Focus management
- Soporte para lectores de pantalla

## 🚢 Despliegue

### Vercel (Recomendado)

1. **Conecta tu repositorio**

   ```bash
   npx vercel
   ```

2. **Configura variables de entorno**
   En el dashboard de Vercel → Settings → Environment Variables

3. **Configura dominio personalizado**
   Settings → Domains → Add domain

### Otros proveedores

- **Netlify**: `npm run build && npm run export`
- **AWS Amplify**: Compatible con Next.js
- **Railway**: Deploy automático desde Git

## 🔒 Seguridad y Cumplimiento

### HTTPS obligatorio

```typescript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: [
          {
            key: "Strict-Transport-Security",
            value: "max-age=31536000; includeSubDomains",
          },
        ],
      },
    ];
  },
};
```

### Rate Limiting

El endpoint `/api/leads` incluye:

- Límite de 5 envíos por IP cada 15 minutos
- Validación con hCaptcha
- Sanitización de datos

### Privacidad (GDPR)

- Cookie banner con opciones granulares
- Consentimiento explícito para analytics
- Política de privacidad enlazada

## 🧪 Testing

```bash
# Pruebas unitarias
npm run test

# Pruebas e2e
npm run test:e2e

# Lighthouse CI
npm run lighthouse

# Verificación de accesibilidad
npm run a11y
```

## 📞 Soporte

### Documentación

- [Next.js 15 Docs](https://nextjs.org/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [Shadcn/UI](https://ui.shadcn.com)
- [GSAP](https://greensock.com/docs/)

### Contacto

- **Email**: dev@bcloud.cl
- **WhatsApp**: +56 9 1234 5678
- **Slack**: #dev-landing-page

---

**Desarrollado con ❤️ para BCLoud por el equipo de desarrollo**

_Landing page optimizada para conversión, accesibilidad y performance._
