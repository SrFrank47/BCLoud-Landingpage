"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CreditCard,
  Truck,
  Workflow,
  ServerCog,
  ArrowUpRight,
} from "lucide-react";
import { useScrollTrigger } from "@/hooks/useScrollTrigger";

const categories = [
  {
    id: "payments",
    title: "Pagos certificados en Chile",
    description:
      "Conecta las pasarelas que tus clientes ya confían y concilia tus ventas automáticamente en pesos chilenos.",
    icon: CreditCard,
    gradient:
      "from-blue-500/10 via-blue-500/5 to-transparent dark:from-blue-500/25 dark:via-blue-400/10 dark:to-transparent",
    badges: ["Webpay", "Flow", "MercadoPago", "Fpay"],
    badgeVariant: "blue" as const,
    features: [
      "Link de pago inteligente y QR con confirmación en tiempo real",
      "Conciliación automática con tu cuenta corriente",
      "Pagos en cuotas, débito, prepago y transferencias",
    ],
  },
  {
    id: "delivery",
    title: "Logística y última milla conectada",
    description:
      "Sincroniza inventario, tiempos de entrega y tarifas con tus plataformas de despacho favoritas.",
    icon: Truck,
    gradient:
      "from-emerald-500/10 via-emerald-500/5 to-transparent dark:from-emerald-500/25 dark:via-emerald-400/10 dark:to-transparent",
    badges: ["PedidosYa", "Rappi", "Uber Direct", "Chilexpress"],
    badgeVariant: "green" as const,
    features: [
      "Cálculo dinámico de tiempos de entrega por comuna",
      "Actualización automática de estados y números de seguimiento",
      "Optimización de rutas para retiro en tienda y delivery",
    ],
  },
  {
    id: "management",
    title: "Gestión y contabilidad sin fricción",
    description:
      "Exporta ventas, IVA y movimientos a tus sistemas contables o BI con un clic.",
    icon: Workflow,
    gradient:
      "from-purple-500/10 via-purple-500/5 to-transparent dark:from-purple-500/25 dark:via-purple-400/10 dark:to-transparent",
    badges: ["Softland", "Defontana", "Google Sheets", "Power BI"],
    badgeVariant: "purple" as const,
    features: [
      "API REST segura con webhooks listos para usar",
      "Reportes automáticos diarios en formato SII",
      "Dashboards en vivo para tu equipo comercial",
    ],
  },
];

const highlights = [
  {
    value: "15+",
    label: "integraciones listas",
  },
  {
    value: "24h",
    label: "para activarlas",
  },
  {
    value: "99.9%",
    label: "uptime monitoreado",
  },
];

const infrastructureIntegrations = [
  { name: "AWS SES", variant: "outline" as const },
  { name: "Azure AD", variant: "outline" as const },
  { name: "Supabase", variant: "outline" as const },
  { name: "WhatsApp Cloud", variant: "outline" as const },
  { name: "Jumpseller", variant: "outline" as const },
  { name: "Shopify", variant: "outline" as const },
  { name: "Zapier", variant: "outline" as const },
  { name: "HubSpot", variant: "outline" as const },
];

export default function Integrations() {
  const sectionRef = useScrollTrigger();

  return (
    <section
      ref={sectionRef}
      id="integraciones"
      className="relative py-20 sm:py-32 bg-gray-50 dark:bg-gray-950 overflow-hidden"
      aria-labelledby="integrations-title"
    >
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-primary/10 dark:from-primary/20 to-transparent pointer-events-none" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center space-y-6 animate-fade-in">
          <Badge className="mx-auto w-fit px-4 py-1 text-sm tracking-wide uppercase bg-primary/10 text-primary dark:bg-primary/20 dark:text-primary-foreground">
            Integraciones
          </Badge>
          <h2
            id="integrations-title"
            className="text-3xl sm:text-4xl font-bold tracking-tight text-gray-900 dark:text-white"
          >
            Ecosistema conectado para vender sin fricción
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Activa pasarelas de pago, logística y herramientas digitales en
            minutos. Todo fluye en tiempo real gracias a nuestras integraciones
            certificadas para comercios en Chile.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <Card
                key={category.id}
                className="integration-card relative isolate overflow-hidden bg-white/80 dark:bg-gray-900/70 backdrop-blur border border-gray-200/60 dark:border-white/10 shadow-lg shadow-primary/5 dark:shadow-black/40 animate-fade-in"
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-gradient-to-br ${category.gradient}`}
                />
                <CardHeader className="relative z-10 flex flex-col gap-4">
                  <div className="inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-white/80 dark:bg-gray-900/80 shadow-inner">
                    <Icon className="h-7 w-7 text-primary" aria-hidden="true" />
                  </div>
                  <div>
                    <CardTitle className="text-2xl font-semibold text-gray-900 dark:text-white">
                      {category.title}
                    </CardTitle>
                    <CardDescription className="mt-3 text-base text-gray-600 dark:text-gray-300">
                      {category.description}
                    </CardDescription>
                  </div>

                  <div className="flex flex-wrap gap-2 animate-stagger">
                    {category.badges.map((integration) => (
                      <Badge
                        key={integration}
                        variant={category.badgeVariant}
                        className="backdrop-blur text-sm px-3 py-1"
                      >
                        {integration}
                      </Badge>
                    ))}
                  </div>
                </CardHeader>

                <CardContent className="relative z-10">
                  <ul className="space-y-4 animate-stagger">
                    {category.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-sm text-gray-700 dark:text-gray-200"
                      >
                        <ArrowUpRight
                          className="mt-1 h-4 w-4 text-primary dark:text-primary-foreground"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:items-center">
          <Card className="animate-fade-in bg-white/80 dark:bg-gray-900/70 backdrop-blur border border-gray-200/60 dark:border-white/10">
            <CardHeader>
              <div className="flex items-center gap-3">
                <ServerCog
                  className="h-6 w-6 text-primary"
                  aria-hidden="true"
                />
                <CardTitle className="text-2xl text-gray-900 dark:text-white">
                  Infraestructura operativa
                </CardTitle>
              </div>
              <CardDescription className="text-gray-600 dark:text-gray-300">
                Automatiza campañas, notificaciones y flujos internos conectando
                herramientas modernas sin código.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-3 animate-stagger">
                {infrastructureIntegrations.map((item) => (
                  <Badge
                    key={item.name}
                    variant={item.variant}
                    className="border-gray-200 text-gray-700 dark:border-white/20 dark:text-gray-200"
                  >
                    {item.name}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="animate-fade-in bg-gradient-to-br from-primary/90 to-indigo-600 text-white border-none shadow-xl">
            <CardHeader>
              <CardTitle className="text-2xl font-semibold">
                Integraciones monitoreadas 24/7
              </CardTitle>
              <CardDescription className="text-primary-foreground/80">
                Nuestro equipo técnico supervisa cada conector y te acompaña
                durante la activación para que nada se caiga.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <dl className="grid grid-cols-3 gap-4 animate-stagger">
                {highlights.map((highlight) => (
                  <div key={highlight.label}>
                    <dt className="text-sm uppercase tracking-wide text-primary-foreground/70">
                      {highlight.label}
                    </dt>
                    <dd className="text-3xl font-bold text-white">
                      {highlight.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
