"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Clock, AlertTriangle } from "lucide-react";
import { generateWhatsAppLink } from "@/lib/utils";
import { useGSAP, areAnimationsDisabled } from "@/hooks/useGSAP";
import { gsap } from "gsap";
import { useAccessibility } from "@/contexts/AccessibilityContext";

const footerSections = [
  {
    title: "Producto",
    links: [
      { name: "Características", href: "#beneficios" },
      { name: "Cómo funciona", href: "#como-funciona" },
      { name: "Planes y precios", href: "#planes" },
      { name: "Integraciones", href: "#integraciones" },
      { name: "Demo gratuita", href: "#contacto" },
    ],
  },
  {
    title: "Soporte",
    links: [
      { name: "Preguntas frecuentes", href: "#faq" },
      { name: "Centro de ayuda", href: "/ayuda" },
      { name: "Documentación", href: "/docs" },
      { name: "Estado del sistema", href: "/status" },
      { name: "Contacto", href: "#contacto" },
    ],
  },
  {
    title: "Empresa",
    links: [
      { name: "Sobre nosotros", href: "/sobre-nosotros" },
      { name: "Blog", href: "/blog" },
      { name: "Casos de éxito", href: "/casos-exito" },
      { name: "Trabajar con nosotros", href: "/careers" },
      { name: "Prensa", href: "/prensa" },
    ],
  },
  {
    title: "Legal",
    links: [
      { name: "Términos y condiciones", href: "/terminos" },
      { name: "Política de privacidad", href: "/privacidad" },
      { name: "Política de cookies", href: "/cookies" },
      { name: "Aviso de licencias", href: "/licencias" },
      { name: "Cumplimiento normativo", href: "/compliance" },
    ],
  },
];

const socialLinks = [
  { name: "LinkedIn", href: "https://linkedin.com/company/bcloud", icon: "📘" },
  { name: "Instagram", href: "https://instagram.com/bcloud.shop", icon: "📷" },
  { name: "Facebook", href: "https://facebook.com/bcloud.shop", icon: "📖" },
  { name: "YouTube", href: "https://youtube.com/@bcloud", icon: "📺" },
];

export default function Footer() {
  const whatsappMessage =
    "Hola, me interesa conocer más sobre BCLoud para mi botillería. ¿Pueden darme más información?";
  const whatsappLink = generateWhatsAppLink("56912345678", whatsappMessage);
  const footerRef = useRef<HTMLElement>(null);
  const { animationsEnabled } = useAccessibility();

  useGSAP();

  useEffect(() => {
    const footerEl = footerRef.current;
    if (!footerEl) return;

    const disableAnimations = !animationsEnabled || areAnimationsDisabled();

    if (disableAnimations) {
      footerEl
        .querySelectorAll<HTMLElement>(".footer-animate, .footer-badge")
        .forEach((el) => {
          el.style.opacity = "1";
          el.style.transform = "translateY(0px)";
        });
      return;
    }

    const ctx = gsap.context(() => {
      const blocks = footerEl.querySelectorAll<HTMLElement>(".footer-animate");

      if (blocks.length) {
        gsap.fromTo(
          blocks,
          { opacity: 0, y: 28 },
          {
            opacity: 1,
            y: 0,
            ease: "power2.out",
            duration: 0.7,
            stagger: 0.12,
            scrollTrigger: {
              trigger: footerEl,
              start: "top 90%",
            },
          }
        );
      }

      const badges = footerEl.querySelectorAll<HTMLElement>(".footer-badge");

      if (badges.length) {
        gsap.fromTo(
          badges,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
            scrollTrigger: {
              trigger: footerEl,
              start: "top 85%",
            },
          }
        );
      }
    }, footerEl);

    return () => ctx.revert();
  }, [animationsEnabled]);

  return (
    <footer ref={footerRef} className="bg-gray-900 text-white">
      {/* Main footer content */}
      <div
        className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16"
        suppressHydrationWarning
      >
        <div
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
          suppressHydrationWarning
        >
          {/* Brand and contact info */}
          <div className="lg:col-span-4 footer-animate opacity-0 translate-y-8">
            <Link href="/" className="flex items-center mb-6">
              <span className="text-2xl font-bold text-blue-400">BCLoud</span>
            </Link>

            <p className="text-gray-300 mb-6 leading-relaxed">
              La plataforma líder para digitalizar botillerías y minimarkets en
              Chile. Ayudamos a más de 150 negocios a vender online de forma
              simple y segura.
            </p>

            <div className="space-y-4">
              <div className="flex items-center gap-3 footer-animate opacity-0 translate-y-8">
                <Phone className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-300">Soporte y ventas</p>
                  <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-white hover:text-blue-400 transition-colors"
                  >
                    +56 9 1234 5678
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 footer-animate opacity-0 translate-y-8">
                <Mail className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-300">Email</p>
                  <a
                    href="mailto:hola@bcloud.shop"
                    className="text-white hover:text-blue-400 transition-colors"
                  >
                    ventas@bcloud.shop
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3 footer-animate opacity-0 translate-y-8">
                <Clock className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-300">Horario de atención</p>
                  <p className="text-white">Lun-Vie 9:00-18:00 CLT</p>
                </div>
              </div>

              <div className="flex items-center gap-3 footer-animate opacity-0 translate-y-8">
                <MapPin className="h-5 w-5 text-blue-400 flex-shrink-0" />
                <div>
                  <p className="text-sm text-gray-300">Ubicación</p>
                  <p className="text-white">Santiago, Chile</p>
                </div>
              </div>
            </div>
          </div>

          {/* Footer sections */}
          <div className="lg:col-span-8">
            <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
              {footerSections.map((section) => (
                <div
                  key={section.title}
                  className="footer-animate opacity-0 translate-y-8"
                >
                  <h3 className="text-white font-semibold mb-4">
                    {section.title}
                  </h3>
                  <ul className="space-y-3">
                    {section.links.map((link) => (
                      <li key={link.name}>
                        <Link
                          href={link.href}
                          className="text-gray-300 hover:text-white transition-colors text-sm"
                        >
                          {link.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Age restriction notice */}
        <div className="mt-12 pt-8 border-t border-gray-800">
          <div className="bg-amber-900/20 border border-amber-700/50 rounded-lg p-4 mb-8 footer-animate opacity-0 translate-y-8">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-amber-400 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-amber-100 font-semibold mb-2">
                  Aviso importante sobre venta de alcohol
                </h4>
                <p className="text-amber-200 text-sm leading-relaxed">
                  BCLoud facilita la venta de bebidas alcohólicas exclusivamente
                  a personas mayores de 18 años. Es responsabilidad del comercio
                  verificar la edad del comprador al momento de la entrega. El
                  consumo excesivo de alcohol es dañino para la salud.
                </p>
                <p className="text-amber-200 text-xs mt-2">
                  Cumplimos con la Ley N° 19.925 sobre expendio y consumo de
                  bebidas alcohólicas.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Social links and newsletter */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 footer-animate opacity-0 translate-y-8">
          <div className="flex items-center gap-6 footer-animate opacity-0 translate-y-8">
            <span className="text-gray-300 text-sm">Síguenos:</span>
            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-300 hover:text-white transition-colors"
                  aria-label={`Síguenos en ${social.name}`}
                >
                  <span className="text-xl" role="img" aria-hidden="true">
                    {social.icon}
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="text-center lg:text-right footer-animate opacity-0 translate-y-8">
            <p className="text-gray-300 text-sm mb-2">
              Recibe tips de digitalización en tu email
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="tu@email.com"
                className="px-4 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                aria-label="Email para newsletter"
              />
              <button
                type="button"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 rounded-lg text-white text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900"
              >
                Suscribir
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800 bg-gray-950">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-4 footer-animate opacity-0 translate-y-8">
            <div className="flex flex-col lg:flex-row items-center gap-4 text-sm text-gray-400 footer-animate opacity-0 translate-y-8">
              <p>© 2025 BCLoud SpA. Todos los derechos reservados.</p>
              <div className="hidden lg:block w-1 h-1 bg-gray-600 rounded-full" />
              <p>RUT: 12.345.678-9</p>
              <div className="hidden lg:block w-1 h-1 bg-gray-600 rounded-full" />
              <p>Hecho con ❤️ en Chile</p>
            </div>

            <div className="flex items-center gap-6 text-sm footer-animate opacity-0 translate-y-8">
              <Link
                href="/terminos"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Términos
              </Link>
              <Link
                href="/privacidad"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Privacidad
              </Link>
              <Link
                href="/cookies"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Cookies
              </Link>
            </div>
          </div>

          {/* Trust badges */}
          <div className="mt-6 pt-6 border-t border-gray-800 footer-animate opacity-0 translate-y-8">
            <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-gray-500">
              <div className="flex items-center gap-2 footer-badge opacity-0 translate-y-2">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span>SSL Seguro</span>
              </div>
              <div className="flex items-center gap-2 footer-badge opacity-0 translate-y-2">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span>Uptime 99.9%</span>
              </div>
              <div className="flex items-center gap-2 footer-badge opacity-0 translate-y-2">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span>GDPR Compliant</span>
              </div>
              <div className="flex items-center gap-2 footer-badge opacity-0 translate-y-2">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span>Webpay Certificado</span>
              </div>
              <div className="flex items-center gap-2 footer-badge opacity-0 translate-y-2">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span>Flow Partner</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
