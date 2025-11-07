"use client";

import { useEffect, useRef, useState } from "react";
import HCaptcha from "@hcaptcha/react-hcaptcha";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertCircle,
  CheckCircle,
  Mail,
  Phone,
  Send,
  Store,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { LeadFormData } from "@/types";
import { formatPhoneNumber, generateWhatsAppLink } from "@/lib/utils";
import { scrollTriggerFadeIn, areAnimationsDisabled } from "@/hooks/useGSAP";
import { useAccessibility } from "@/contexts/AccessibilityContext";

type HCaptchaInstance = InstanceType<typeof HCaptcha>;

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const leadFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, "Ingresa tu nombre completo")
    .max(60, "Nombre demasiado largo"),
  email: z
    .string()
    .trim()
    .email("Ingresa un correo electrónico válido")
    .max(120, "Correo demasiado largo"),
  phone: z
    .string()
    .trim()
    .min(8, "Ingresa un teléfono válido")
    .max(16, "Teléfono demasiado largo"),
  storeName: z
    .string()
    .trim()
    .min(2, "Ingresa el nombre de tu botillería")
    .max(100, "Nombre de botillería demasiado largo"),
  message: z
    .string()
    .trim()
    .max(500, "Máximo 500 caracteres")
    .optional()
    .transform((value) => (value && value.length > 0 ? value : undefined)),
  acceptTerms: z.boolean().refine(Boolean, {
    message: "Debes aceptar los términos y condiciones",
  }),
  acceptMarketing: z.boolean(),
});

type LeadFormRawValues = z.input<typeof leadFormSchema>;
type LeadFormResolvedValues = z.output<typeof leadFormSchema>;
type SubmitStatus = "idle" | "success" | "error";

const defaultValues: LeadFormRawValues = {
  name: "",
  email: "",
  phone: "",
  storeName: "",
  message: "",
  acceptTerms: false,
  acceptMarketing: false,
};

const whatsappMessage =
  "Hola, me interesa conocer más sobre BCLoud para mi botillería. ¿Pueden darme más información?";
const whatsappLink = generateWhatsAppLink("56912345678", whatsappMessage);

export default function LeadForm() {
  const sectionRef = useRef<HTMLElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);
  const successCardRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const captchaRef = useRef<HCaptchaInstance | null>(null);
  const { animationsEnabled } = useAccessibility();

  const [captchaToken, setCaptchaToken] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>("idle");

  const form = useForm<LeadFormRawValues>({
    resolver: zodResolver(leadFormSchema),
    defaultValues,
    mode: "onBlur",
  });

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl || typeof window === "undefined") return;

    const disableAnimations = !animationsEnabled || areAnimationsDisabled();

    if (disableAnimations) {
      sectionEl.style.opacity = "1";
      [formCardRef.current, successCardRef.current].forEach((card) => {
        if (card) {
          card.style.opacity = "1";
          card.style.transform = "translateY(0px)";
        }
      });
      sectionEl
        .querySelectorAll<HTMLElement>(".lead-field, .lead-callout")
        .forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "translateY(0px)";
        });
      return;
    }

    let refreshTimeout: number | null = null;
    let fallbackTimeout: number | null = null;

    const ctx = gsap.context(() => {
      const activeCard =
        submitStatus === "success"
          ? successCardRef.current
          : formCardRef.current;

      if (activeCard) {
        scrollTriggerFadeIn(activeCard);
      }

      const callouts = gsap.utils.toArray<HTMLElement>(
        sectionEl.querySelectorAll(".lead-callout")
      );

      if (callouts.length) {
        gsap.fromTo(
          callouts,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionEl,
              start: "top 85%",
            },
          }
        );
      }

      if (formRef.current && submitStatus !== "success") {
        const fields = gsap.utils.toArray<HTMLElement>(
          formRef.current.querySelectorAll(".lead-field")
        );

        if (fields.length) {
          gsap.fromTo(
            fields,
            { opacity: 0, y: 20 },
            {
              opacity: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.08,
              ease: "power2.out",
              scrollTrigger: {
                trigger: formCardRef.current ?? sectionEl,
                start: "top 80%",
              },
            }
          );
        }
      }
    }, sectionEl);

    refreshTimeout = window.setTimeout(() => {
      ScrollTrigger.refresh();
      refreshTimeout = null;
    }, 50);

    fallbackTimeout = window.setTimeout(() => {
      if (!sectionRef.current) {
        return;
      }

      const computedOpacity = window.getComputedStyle(
        sectionRef.current
      ).opacity;

      if (parseFloat(computedOpacity) < 0.01) {
        sectionRef.current.style.opacity = "1";
      }

      [formCardRef.current, successCardRef.current].forEach((card) => {
        if (!card) {
          return;
        }

        const { opacity, transform } = window.getComputedStyle(card);

        if (parseFloat(opacity) < 0.01) {
          card.style.opacity = "1";
        }

        if (transform === "none") {
          return;
        }

        const matrix = new DOMMatrixReadOnly(transform);
        if (matrix.m42 !== 0) {
          card.style.transform = "translateY(0px)";
        }
      });
    }, 400);

    return () => {
      ctx.revert();
      if (refreshTimeout) {
        window.clearTimeout(refreshTimeout);
      }
      if (fallbackTimeout) {
        window.clearTimeout(fallbackTimeout);
      }
    };
  }, [submitStatus, animationsEnabled]);

  const handleValidSubmit = async (rawValues: LeadFormRawValues) => {
    const values: LeadFormResolvedValues = leadFormSchema.parse(rawValues);

    if (!captchaToken) {
      form.setError("root", {
        message: "Por favor completa la verificación CAPTCHA",
      });
      return;
    }

    setIsSubmitting(true);
    setSubmitStatus("idle");

    try {
      const payload: LeadFormData & {
        captchaToken: string;
        timestamp: string;
        source: string;
      } = {
        ...values,
        phone: formatPhoneNumber(values.phone),
        captchaToken,
        timestamp: new Date().toISOString(),
        source: "landing-page",
      };

      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json().catch(() => null);

      if (!response.ok) {
        throw new Error(
          result?.error ?? "No pudimos enviar tu solicitud. Intenta nuevamente."
        );
      }

      setSubmitStatus("success");
      form.reset(defaultValues);
      setCaptchaToken(null);
      captchaRef.current?.resetCaptcha();

      if (typeof window !== "undefined") {
        const gtag = (window as { gtag?: (...args: unknown[]) => void }).gtag;

        gtag?.("event", "conversion", {
          send_to: "AW-CONVERSION_ID/CONVERSION_LABEL",
          value: 1.0,
          currency: "CLP",
        });
      }
    } catch (error) {
      console.error("Error submitting lead form", error);
      setSubmitStatus("error");
      form.setError("root", {
        message:
          error instanceof Error
            ? error.message
            : "Ocurrió un error inesperado. Intenta nuevamente.",
      });
      setCaptchaToken(null);
      captchaRef.current?.resetCaptcha();
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="contacto"
      className="relative py-20 sm:py-32 bg-blue-50/70 dark:bg-blue-950/30 opacity-0"
    >
      <div
        className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8"
        suppressHydrationWarning
      >
        <div
          className="text-center mb-12 space-y-4 lead-callout opacity-0 translate-y-6"
          suppressHydrationWarning
        >
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">
            Comienza a digitalizar tu botillería hoy
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Completa el formulario y te contactamos en menos de 2 horas hábiles
            para agendar una demo personalizada.
          </p>
        </div>

        {submitStatus === "success" ? (
          <Card
            ref={successCardRef}
            className="bg-white dark:bg-gray-900 shadow-xl border border-blue-100/80 dark:border-blue-900/40 opacity-0 translate-y-8"
          >
            <CardContent className="p-10 text-center space-y-6">
              <CheckCircle className="h-16 w-16 text-green-500 dark:text-green-400 mx-auto" />
              <div className="space-y-3">
                <h3 className="text-2xl font-semibold text-gray-900 dark:text-white">
                  ¡Gracias por tu interés!
                </h3>
                <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                  Hemos recibido tu información correctamente. Nuestro equipo se
                  pondrá en contacto contigo dentro de las próximas 2 horas
                  hábiles para coordinar tu onboarding.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lead-callout opacity-0 translate-y-4">
                <Button
                  variant="outline"
                  asChild
                  className="dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    Chatear por WhatsApp
                  </a>
                </Button>
                <Button
                  onClick={() => {
                    setSubmitStatus("idle");
                    captchaRef.current?.resetCaptcha();
                    setCaptchaToken(null);
                  }}
                  className="bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-700 dark:hover:bg-blue-600"
                >
                  Enviar otra consulta
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card
            ref={formCardRef}
            className="bg-white dark:bg-gray-900 shadow-2xl border border-blue-100/80 dark:border-blue-900/40 opacity-0 translate-y-8"
          >
            <CardHeader className="text-center pb-6 space-y-2 lead-callout opacity-0 translate-y-4">
              <CardTitle className="text-2xl font-semibold text-gray-900 dark:text-white">
                Solicita tu demo gratuita
              </CardTitle>
              <CardDescription className="text-gray-600 dark:text-gray-300">
                Sin compromiso. Setup e implementación incluidos.
              </CardDescription>
            </CardHeader>

            <CardContent className="px-6 pb-8 sm:px-10">
              <Form {...form}>
                <form
                  ref={formRef}
                  onSubmit={form.handleSubmit(handleValidSubmit)}
                  className="space-y-8"
                  noValidate
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem className="lead-field opacity-0 translate-y-4">
                          <FormLabel className="flex items-center gap-2 dark:text-gray-200">
                            <Store className="h-4 w-4" />
                            Nombre completo *
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Tu nombre completo"
                              {...field}
                              autoComplete="name"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="storeName"
                      render={({ field }) => (
                        <FormItem className="lead-field opacity-0 translate-y-4">
                          <FormLabel className="flex items-center gap-2 dark:text-gray-200">
                            <Store className="h-4 w-4" />
                            Nombre de tu botillería *
                          </FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Ej: Botillería El Rincón"
                              {...field}
                              autoComplete="organization"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem className="lead-field opacity-0 translate-y-4">
                          <FormLabel className="flex items-center gap-2 dark:text-gray-200">
                            <Mail className="h-4 w-4" />
                            Email *
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="email"
                              placeholder="tu@email.com"
                              {...field}
                              autoComplete="email"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem className="lead-field opacity-0 translate-y-4">
                          <FormLabel className="flex items-center gap-2 dark:text-gray-200">
                            <Phone className="h-4 w-4" />
                            Teléfono (WhatsApp) *
                          </FormLabel>
                          <FormControl>
                            <Input
                              type="tel"
                              placeholder="+56 9 1234 5678"
                              {...field}
                              autoComplete="tel"
                            />
                          </FormControl>
                          <FormDescription className="dark:text-gray-400">
                            Usaremos este número para confirmarte la demo.
                          </FormDescription>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem className="lead-field opacity-0 translate-y-4">
                        <FormLabel className="dark:text-gray-200">
                          Cuéntanos más sobre tu negocio (opcional)
                        </FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Ej: Tengo 2 sucursales y vendo principalmente cervezas artesanales..."
                            className="min-h-[120px]"
                            {...field}
                          />
                        </FormControl>
                        <FormDescription className="dark:text-gray-400">
                          Ayúdanos a preparar una demo más personalizada.
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex justify-center lead-field opacity-0 translate-y-4">
                    <HCaptcha
                      ref={captchaRef}
                      sitekey={
                        process.env.NEXT_PUBLIC_HCAPTCHA_SITE_KEY ??
                        "your-site-key"
                      }
                      onVerify={(token) => setCaptchaToken(token)}
                      onExpire={() => setCaptchaToken(null)}
                      onError={() => setCaptchaToken(null)}
                    />
                  </div>

                  <div className="space-y-4">
                    <FormField
                      control={form.control}
                      name="acceptTerms"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 lead-field opacity-0 translate-y-4">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                              aria-invalid={!!form.formState.errors.acceptTerms}
                            />
                          </FormControl>
                          <div className="space-y-1 leading-none">
                            <FormLabel className="text-sm cursor-pointer dark:text-gray-200">
                              Acepto los{" "}
                              <a
                                href="/terminos"
                                className="text-blue-600 hover:underline dark:text-blue-400"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                términos y condiciones
                              </a>{" "}
                              y la{" "}
                              <a
                                href="/privacidad"
                                className="text-blue-600 hover:underline dark:text-blue-400"
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                política de privacidad
                              </a>{" "}
                              de BCLoud *
                            </FormLabel>
                            <FormMessage />
                          </div>
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="acceptMarketing"
                      render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 lead-field opacity-0 translate-y-4">
                          <FormControl>
                            <Checkbox
                              checked={field.value}
                              onCheckedChange={field.onChange}
                            />
                          </FormControl>
                          <FormLabel className="text-sm cursor-pointer dark:text-gray-200">
                            Quiero recibir tips de digitalización y ofertas
                            especiales por email.
                          </FormLabel>
                        </FormItem>
                      )}
                    />
                  </div>

                  <div className="lead-field opacity-0 translate-y-4">
                    <Button
                      type="submit"
                      size="lg"
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white dark:bg-blue-700 dark:hover:bg-blue-600"
                      disabled={isSubmitting || !captchaToken}
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                          Enviando...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4 mr-2" />
                          Solicitar demo gratuita
                        </>
                      )}
                    </Button>
                  </div>

                  {submitStatus === "error" && (
                    <div className="lead-field opacity-0 translate-y-4 flex items-center gap-3 p-4 bg-red-50 dark:bg-red-900/30 border border-red-200 dark:border-red-800 rounded-lg">
                      <AlertCircle className="h-5 w-5 text-red-500 dark:text-red-400" />
                      <span className="text-sm text-red-700 dark:text-red-300">
                        {form.formState.errors.root?.message ??
                          "Ocurrió un error. Intenta nuevamente."}
                      </span>
                    </div>
                  )}
                </form>
              </Form>

              <div className="mt-10 pt-8 border-t border-gray-200 dark:border-gray-700 text-center lead-callout opacity-0 translate-y-6">
                <p className="text-sm text-gray-600 dark:text-gray-300 mb-4">
                  ¿Prefieres hablar directamente? También puedes contactarnos
                  por:
                </p>
                <Button
                  variant="outline"
                  asChild
                  className="dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
                >
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Phone className="h-4 w-4 mr-2" />
                    WhatsApp: +56 9 1234 5678
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
}
