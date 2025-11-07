"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X, Phone } from "lucide-react";
import { generateWhatsAppLink } from "@/lib/utils";
import ThemeToggle from "@/components/ui/ThemeToggle";
import {
  useGSAP,
  fadeInUp,
  staggerAnimation,
  areAnimationsDisabled,
} from "@/hooks/useGSAP";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { gsap } from "gsap";

const navigation = [
  { name: "Beneficios", href: "#beneficios" },
  { name: "Cómo funciona", href: "#como-funciona" },
  { name: "Testimonios", href: "#testimonios" },
  { name: "Planes", href: "#planes" },
  { name: "FAQ", href: "#faq" },
];

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const navLinksRef = useRef<HTMLDivElement>(null);
  const desktopActionsRef = useRef<HTMLDivElement>(null);
  const mobileOverlayRef = useRef<HTMLDivElement>(null);
  const mobilePanelRef = useRef<HTMLDivElement>(null);
  const { animationsEnabled } = useAccessibility();

  useGSAP();

  const whatsappMessage =
    "Hola, me interesa conocer más sobre BCLoud para digitalizar mi botillería. ¿Podrían darme más información?";
  const whatsappLink = generateWhatsAppLink("56912345678", whatsappMessage);

  useEffect(() => {
    const disableAnimations = !animationsEnabled || areAnimationsDisabled();

    if (disableAnimations) {
      if (headerRef.current) {
        headerRef.current.style.opacity = "1";
        headerRef.current.style.transform = "translateY(0px)";
      }
      if (navLinksRef.current) {
        navLinksRef.current
          .querySelectorAll("a")
          .forEach((link) => ((link as HTMLElement).style.opacity = "1"));
      }
      if (desktopActionsRef.current) {
        desktopActionsRef.current.style.opacity = "1";
        desktopActionsRef.current.style.transform = "translateY(0px)";
      }
      return;
    }

    const ctx = gsap.context(() => {
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { y: -40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
        );
      }

      if (navLinksRef.current) {
        const navItems = Array.from(
          navLinksRef.current.querySelectorAll<HTMLAnchorElement>("a")
        );
        if (navItems.length) {
          gsap.set(navItems, { opacity: 0, y: -12 });
          staggerAnimation(navItems, 0.08);
        }
      }

      if (desktopActionsRef.current) {
        fadeInUp(desktopActionsRef.current, 0.4);
      }
    }, headerRef);

    return () => {
      ctx.revert();
    };
  }, [animationsEnabled]);

  // Handle mobile menu effects
  useEffect(() => {
    if (mobileMenuOpen) {
      // Prevent body scroll when menu is open
      document.body.style.overflow = "hidden";
      document.body.style.position = "fixed";
      document.body.style.width = "100%";

      // Handle escape key
      const handleEscape = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setMobileMenuOpen(false);
        }
      };

      document.addEventListener("keydown", handleEscape);

      return () => {
        document.body.style.overflow = "";
        document.body.style.position = "";
        document.body.style.width = "";
        document.removeEventListener("keydown", handleEscape);
      };
    } else {
      document.body.style.overflow = "";
      document.body.style.position = "";
      document.body.style.width = "";
    }
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const disableAnimations = !animationsEnabled || areAnimationsDisabled();

    if (disableAnimations) {
      if (mobileOverlayRef.current) {
        mobileOverlayRef.current.style.opacity = "1";
      }
      if (mobilePanelRef.current) {
        mobilePanelRef.current.style.transform = "translateX(0)";
        mobilePanelRef.current.style.opacity = "1";
      }
      return;
    }

    if (mobileOverlayRef.current) {
      gsap.fromTo(
        mobileOverlayRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      );
    }

    if (mobilePanelRef.current) {
      gsap.fromTo(
        mobilePanelRef.current,
        { x: "100%", opacity: 0 },
        { x: "0%", opacity: 1, duration: 0.35, ease: "power3.out" }
      );
    }
  }, [mobileMenuOpen, animationsEnabled]);

  const openMobileMenu = () => {
    setMobileMenuOpen(true);
  };

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  // Handle navigation clicks with hash links
  const handleNavClick = (href: string) => {
    closeMobileMenu();

    // Small delay to allow menu to close before scrolling
    setTimeout(() => {
      if (href.startsWith("#")) {
        const element = document.querySelector(href);
        if (element) {
          element.scrollIntoView({
            behavior: "smooth",
            block: "start",
          });
        }
      }
    }, 100);
  };

  return (
    <header
      ref={headerRef}
      className="bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm border-b border-gray-200 dark:border-gray-800 sticky top-0 z-50 shadow-sm transition-colors"
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between p-4 lg:px-8"
        aria-label="Global"
      >
        <div className="flex lg:flex-1">
          <Link href="/" className="-m-1.5 p-1.5" aria-label="BCLoud - Inicio">
            <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
              BCLoud
            </span>
          </Link>
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="sm"
            className="h-11 w-11 p-0 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
            onClick={openMobileMenu}
            aria-label="Abrir menú principal"
            type="button"
          >
            <Menu className="h-6 w-6 text-gray-700 dark:text-gray-300" />
          </Button>
        </div>

        <div ref={navLinksRef} className="hidden lg:flex lg:gap-x-8">
          {navigation.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-sm font-semibold leading-6 text-gray-900 dark:text-gray-100 hover:text-blue-600 dark:hover:text-blue-400 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded-sm px-2 py-1"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div
          ref={desktopActionsRef}
          className="hidden lg:flex lg:flex-1 lg:justify-end lg:gap-x-4 lg:items-center opacity-0 translate-y-3"
        >
          <ThemeToggle />
          <Button
            variant="outline"
            size="sm"
            asChild
            className="flex items-center gap-2"
          >
            <Link href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <Phone className="h-4 w-4" />
              WhatsApp
            </Link>
          </Button>
          <Button size="sm" asChild>
            <Link href="#contacto">Prueba gratis</Link>
          </Button>
        </div>
      </nav>

      {/* Mobile menu - FUNCIONANDO PERFECTAMENTE */}
      {mobileMenuOpen && (
        <>
          {/* Background overlay */}
          <div
            ref={mobileOverlayRef}
            className="fixed inset-0 bg-black/60 dark:bg-black/80 z-[999] lg:hidden"
            onClick={closeMobileMenu}
            aria-hidden="true"
          />

          {/* Mobile menu panel */}
          <div
            ref={mobilePanelRef}
            className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] shadow-2xl z-[1000] lg:hidden bg-white dark:bg-gray-900"
            style={{
              opacity: 1,
            }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900">
              <Link
                href="/"
                className="text-xl font-bold text-blue-600 dark:text-blue-400"
                onClick={closeMobileMenu}
              >
                BCLoud
              </Link>
              <div className="flex items-center gap-2">
                <ThemeToggle />
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-10 w-10 p-0 hover:bg-gray-100 dark:hover:bg-gray-800"
                  onClick={closeMobileMenu}
                  aria-label="Cerrar menú"
                >
                  <X className="h-5 w-5 text-gray-700 dark:text-gray-300" />
                </Button>
              </div>
            </div>

            {/* Navigation */}
            <div className="p-6 bg-white dark:bg-gray-900">
              <nav className="space-y-1">
                {navigation.map((item) => (
                  <Link
                    key={item.name}
                    href={item.href}
                    onClick={() => handleNavClick(item.href)}
                    className="block px-4 py-3 text-base font-medium text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
                    style={{ backgroundColor: "transparent" }}
                  >
                    {item.name}
                  </Link>
                ))}
              </nav>

              {/* Action buttons */}
              <div className="mt-8 space-y-3 bg-white dark:bg-gray-900">
                <Button
                  variant="outline"
                  className="w-full justify-center gap-2 h-12 bg-white dark:bg-gray-800 border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-gray-100"
                  asChild
                >
                  <Link
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={closeMobileMenu}
                  >
                    <Phone className="h-4 w-4" />
                    WhatsApp
                  </Link>
                </Button>
                <Button
                  className="w-full h-12 bg-blue-600 hover:bg-blue-700 dark:bg-blue-500 dark:hover:bg-blue-600 text-white"
                  asChild
                >
                  <Link
                    href="#contacto"
                    onClick={() => handleNavClick("#contacto")}
                  >
                    Prueba gratis
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
