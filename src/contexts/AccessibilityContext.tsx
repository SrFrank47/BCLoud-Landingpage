"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type ScrollTriggerInstance = import("gsap/ScrollTrigger").ScrollTrigger;

interface AccessibilityContextType {
  animationsEnabled: boolean;
  toggleAnimations: () => void;
}

const AccessibilityContext = createContext<
  AccessibilityContextType | undefined
>(undefined);

export function AccessibilityProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const preferenceLoadedRef = useRef(false);
  const pendingRefreshRef = useRef<number | null>(null);

  // Load animation preference from localStorage on mount
  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    try {
      const savedPreference = window.localStorage.getItem(
        "bcloud-animations-enabled"
      );

      if (savedPreference !== null) {
        setAnimationsEnabled(JSON.parse(savedPreference));
      } else {
        window.localStorage.setItem("bcloud-animations-enabled", "true");
      }
      preferenceLoadedRef.current = true;
    } catch (error) {
      console.error("Error loading animation preference", error);
      setAnimationsEnabled(true);
      preferenceLoadedRef.current = true;
    }
  }, []);

  const applyAnimationPreference = useCallback((enabled: boolean) => {
    if (typeof window === "undefined") {
      return;
    }

    const root = document.documentElement;

    root.style.setProperty("--animations-enabled", enabled ? "1" : "0");
    root.classList.toggle("reduce-motion", !enabled);

    if (gsap) {
      const timeline = gsap.globalTimeline;
      const timelineChildren = timeline.getChildren(false, true, true);

      if (enabled) {
        timeline.timeScale(1);
        timelineChildren.forEach((child) => {
          child.timeScale(1);
          child.progress(0);
          child.play(0);
        });
        timeline.play(0);
      } else {
        timelineChildren.forEach((child) => {
          child.progress(1);
          child.pause();
        });
        timeline.pause();
      }
    }

    if (ScrollTrigger) {
      const triggers = ScrollTrigger.getAll() as ScrollTriggerInstance[];

      triggers.forEach((trigger) => {
        const { animation } = trigger;

        if (enabled) {
          trigger.enable(false, true);
          if (animation) {
            animation.timeScale(1);
            animation.progress(0);
            animation.play(0);
          }
        } else {
          if (animation) {
            animation.progress(1);
            animation.pause();
          }
          trigger.disable(false);
        }
      });

      if (enabled) {
        if (pendingRefreshRef.current) {
          window.clearTimeout(pendingRefreshRef.current);
        }
        pendingRefreshRef.current = window.setTimeout(() => {
          ScrollTrigger.refresh();
          pendingRefreshRef.current = null;
        }, 60);
      }
    }
  }, []);

  // Update CSS custom property and localStorage when preference changes
  useLayoutEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    applyAnimationPreference(animationsEnabled);

    // Save to localStorage
    if (preferenceLoadedRef.current) {
      try {
        window.localStorage.setItem(
          "bcloud-animations-enabled",
          JSON.stringify(animationsEnabled)
        );
      } catch (error) {
        console.error("Error saving animation preference", error);
      }
    }
  }, [animationsEnabled, applyAnimationPreference]);

  useEffect(() => {
    return () => {
      if (pendingRefreshRef.current) {
        window.clearTimeout(pendingRefreshRef.current);
      }
    };
  }, []);

  const toggleAnimations = () => {
    setAnimationsEnabled((prev) => !prev);
  };

  return (
    <AccessibilityContext.Provider
      value={{ animationsEnabled, toggleAnimations }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const context = useContext(AccessibilityContext);
  if (context === undefined) {
    throw new Error(
      "useAccessibility must be used within an AccessibilityProvider"
    );
  }
  return context;
}
