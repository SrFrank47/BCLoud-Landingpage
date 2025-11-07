"use client";

import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Register GSAP plugins
if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export const areAnimationsDisabled = () => {
  if (typeof window === "undefined") {
    return true;
  }

  const root = document.documentElement;
  if (root.classList.contains("reduce-motion")) {
    return true;
  }

  const flag = window
    .getComputedStyle(root)
    .getPropertyValue("--animations-enabled")
    .trim();

  return !flag || flag === "0";
};

export const useGSAP = () => {
  const contextRef = useRef<gsap.Context | null>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && !areAnimationsDisabled()) {
      contextRef.current = gsap.context(() => {
        // Global GSAP settings
        gsap.defaults({
          duration: 0.8,
          ease: "power2.out",
        });
      });
    }

    return () => {
      if (contextRef.current) {
        contextRef.current.revert();
      }
    };
  }, []);

  return contextRef.current;
};

export const fadeInUp = (element: string | Element, delay = 0) => {
  if (areAnimationsDisabled()) {
    gsap.set(element, { opacity: 1, y: 0 });
    return;
  }

  // Ensure GSAP is available
  if (typeof gsap === "undefined") {
    console.warn("GSAP not loaded, using CSS fallback");
    if (element instanceof HTMLElement) {
      element.style.opacity = "1";
      element.style.transform = "translateY(0px)";
      element.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    }
    return;
  }

  gsap.fromTo(
    element,
    {
      opacity: 0,
      y: 50,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      delay,
      ease: "power2.out",
    }
  );
};

export const staggerAnimation = (elements: string | Element[], delay = 0.1) => {
  if (areAnimationsDisabled()) {
    gsap.set(elements, { opacity: 1, y: 0 });
    return;
  }

  // Ensure GSAP is available
  if (typeof gsap === "undefined") {
    console.warn("GSAP not loaded, using CSS fallback for stagger");
    if (Array.isArray(elements)) {
      elements.forEach((el, index) => {
        if (el instanceof HTMLElement) {
          setTimeout(() => {
            el.style.opacity = "1";
            el.style.transform = "translateY(0px)";
            el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
          }, index * delay * 1000);
        }
      });
    }
    return;
  }

  gsap.fromTo(
    elements,
    {
      opacity: 0,
      y: 30,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.6,
      stagger: delay,
      ease: "power2.out",
    }
  );
};

export const scrollTriggerFadeIn = (
  element: string | Element,
  triggerElement?: string
) => {
  if (areAnimationsDisabled()) {
    gsap.set(element, { opacity: 1, y: 0 });
    return;
  }

  gsap.fromTo(
    element,
    {
      opacity: 0,
      y: 40,
    },
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power2.out",
      scrollTrigger: {
        trigger: triggerElement || element,
        start: "top 80%",
        end: "bottom 20%",
        toggleActions: "play none none reverse",
      },
    }
  );
};
