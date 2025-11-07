"use client";

import { useState, useEffect, useRef } from "react";
import { ChevronUp } from "lucide-react";
import { useAccessibility } from "@/contexts/AccessibilityContext";

interface ScrollToTopProps {
  showAfter?: number;
  className?: string;
}

export default function ScrollToTop({
  showAfter = 200,
  className = "",
}: ScrollToTopProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [isAnimating, setIsAnimating] = useState(false);
  const { animationsEnabled } = useAccessibility();

  useEffect(() => {
    const updateScrollProgress = () => {
      const scrollPx = document.documentElement.scrollTop;
      const winHeightPx =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const scrolled = Math.min((scrollPx / winHeightPx) * 100, 100);

      setScrollProgress(scrolled);

      const shouldShow = scrollPx > showAfter;
      if (shouldShow !== isVisible) {
        setIsVisible(shouldShow);

        // Animate button appearance/disappearance
        if (buttonRef.current) {
          if (shouldShow) {
            buttonRef.current.style.transform = animationsEnabled
              ? "translateY(0px) scale(1)"
              : "none";
            buttonRef.current.style.opacity = "1";
          } else {
            buttonRef.current.style.transform = animationsEnabled
              ? "translateY(20px) scale(0.8)"
              : "none";
            buttonRef.current.style.opacity = "0";
          }
        }
      }
    };

    // Initial check
    updateScrollProgress();

    // Add scroll listener with throttling for better performance
    let ticking = false;
    const scrollHandler = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          updateScrollProgress();
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", scrollHandler, { passive: true });

    return () => {
      window.removeEventListener("scroll", scrollHandler);
    };
  }, [showAfter, isVisible, animationsEnabled]);

  const scrollToTop = () => {
    if (isAnimating) return;

    setIsAnimating(true);

    // Add click animation
    if (buttonRef.current) {
      buttonRef.current.style.transform = "translateY(0px) scale(0.95)";
      setTimeout(() => {
        if (buttonRef.current) {
          buttonRef.current.style.transform = "translateY(0px) scale(1)";
        }
      }, 150);
    }

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });

    // Reset animation state after scroll completes
    setTimeout(() => {
      setIsAnimating(false);
    }, 1000);
  };

  // Calculate stroke dash array and offset for circular progress
  const radius = 20;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (scrollProgress / 100) * circumference;

  return (
    <button
      ref={buttonRef}
      onClick={scrollToTop}
      disabled={isAnimating}
      className={`
        fixed bottom-8 right-8 z-50
        w-14 h-14 
        bg-blue-600 hover:bg-blue-700 active:bg-blue-800
        text-white
        rounded-full
        shadow-lg hover:shadow-xl
        transition-all duration-300 ease-out
        transform hover:scale-105 active:scale-95
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2
        disabled:cursor-not-allowed
        group
        ${
          isVisible
            ? "opacity-100 translate-y-0"
            : "opacity-0 translate-y-5 pointer-events-none"
        }
        ${className}
      `}
      style={{
        transition: "all 0.3s cubic-bezier(0.4, 0, 0.2, 1)",
      }}
      aria-label="Volver al inicio"
      title={`Volver al inicio (${Math.round(scrollProgress)}% completado)`}
    >
      {/* Progress circle background */}
      <div
        className="absolute inset-0 rounded-full"
        suppressHydrationWarning={true}
      >
        <svg
          className="w-full h-full transform -rotate-90"
          viewBox="0 0 56 56"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Background circle */}
          <circle
            cx="28"
            cy="28"
            r={radius}
            stroke="rgba(255, 255, 255, 0.15)"
            strokeWidth="2.5"
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx="28"
            cy="28"
            r={radius}
            stroke="rgba(255, 255, 255, 0.95)"
            strokeWidth="2.5"
            fill="none"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-200 ease-out"
            style={{
              filter: "drop-shadow(0 0 2px rgba(255, 255, 255, 0.3))",
            }}
          />

          {/* Inner glow effect */}
          <circle
            cx="28"
            cy="28"
            r={radius - 1}
            stroke="rgba(255, 255, 255, 0.1)"
            strokeWidth="1"
            fill="none"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            className="transition-all duration-200 ease-out"
          />
        </svg>
      </div>

      {/* Icon */}
      <div
        className="relative z-10 flex items-center justify-center w-full h-full"
        suppressHydrationWarning={true}
      >
        <ChevronUp
          className={`
            w-6 h-6 
            transition-all duration-300 ease-out
            group-hover:-translate-y-1 group-hover:scale-110
            ${isAnimating ? "animate-pulse" : ""}
          `}
        />
      </div>

      {/* Hover effect ring */}
      <div
        className="absolute inset-0 rounded-full bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"
        suppressHydrationWarning={true}
      ></div>

      {/* Tooltip */}
      <div
        className="absolute bottom-full right-0 mb-3 px-3 py-2 bg-gray-900 text-white text-xs rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap pointer-events-none transform translate-y-1 group-hover:translate-y-0 shadow-lg"
        suppressHydrationWarning={true}
      >
        Volver al inicio ({Math.round(scrollProgress)}%)
        <div
          className="absolute top-full right-3 w-0 h-0 border-l-2 border-r-2 border-t-4 border-transparent border-t-gray-900"
          suppressHydrationWarning={true}
        ></div>
      </div>

      {/* Progress percentage text (only show when > 10%) */}
      {/* {scrollProgress > 10 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[10px] font-bold text-white opacity-0 group-hover:opacity-80 transition-opacity duration-200">
            {Math.round(scrollProgress)}%
          </span>
        </div>
      )} */}
    </button>
  );
}
