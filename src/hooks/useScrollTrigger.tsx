"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { areAnimationsDisabled } from "./useGSAP";

// Registrar los plugins de GSAP
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

// Hook para inicializar GSAP en los componentes
export const useScrollTrigger = () => {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (areAnimationsDisabled()) return;

    const ctx = gsap.context(() => {
      // Animaciones para elementos hijos con la clase .animate-fade-in
      gsap.utils
        .toArray<HTMLElement>(
          ref.current?.querySelectorAll(".animate-fade-in") || []
        )
        .forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              duration: 0.8,
              scrollTrigger: {
                trigger: el,
                start: "top 90%",
                end: "bottom 20%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });

      // Animaciones para elementos hijos con la clase .animate-fade-left
      gsap.utils
        .toArray<HTMLElement>(
          ref.current?.querySelectorAll(".animate-fade-left") || []
        )
        .forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, x: -50 },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                end: "bottom 20%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });

      // Animaciones para elementos hijos con la clase .animate-fade-right
      gsap.utils
        .toArray<HTMLElement>(
          ref.current?.querySelectorAll(".animate-fade-right") || []
        )
        .forEach((el) => {
          gsap.fromTo(
            el,
            { opacity: 0, x: 50 },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              scrollTrigger: {
                trigger: el,
                start: "top 85%",
                end: "bottom 20%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });

      // Animaciones con stagger para listas con la clase .animate-stagger
      gsap.utils
        .toArray<HTMLElement>(
          ref.current?.querySelectorAll(".animate-stagger") || []
        )
        .forEach((container) => {
          const children = gsap.utils.toArray<HTMLElement>(container.children);
          gsap.fromTo(
            children,
            { opacity: 0, y: 30 },
            {
              opacity: 1,
              y: 0,
              stagger: 0.1,
              duration: 0.6,
              scrollTrigger: {
                trigger: container,
                start: "top 90%",
                toggleActions: "play none none reverse",
              },
            }
          );
        });

      // Opcional: animación para el propio elemento contenedor
      if (ref.current?.classList.contains("animate-self")) {
        gsap.fromTo(
          ref.current,
          { opacity: 0, y: 50 },
          {
            opacity: 1,
            y: 0,
            duration: 1,
            scrollTrigger: {
              trigger: ref.current,
              start: "top 80%",
              end: "bottom 20%",
              toggleActions: "play none none reverse",
            },
          }
        );
      }
    }, ref);

    return () => ctx.revert();
  }, []);

  return ref;
};
