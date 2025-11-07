"use client";

import { useEffect } from "react";

/**
 * A component that globally suppresses hydration warnings by patching console.error
 * This should be used as a temporary solution while browser extensions
 * are causing hydration mismatches by adding attributes to DOM elements.
 */
export default function HydrationErrorSuppressor() {
  useEffect(() => {
    // Store the original console.error
    const originalConsoleError = console.error;

    // Override console.error to filter out hydration warnings
    console.error = (...args: unknown[]) => {
      const errorMessage = args[0] as string;

      // Check if it's a hydration mismatch error
      if (
        typeof errorMessage === "string" &&
        (errorMessage.includes("Hydration failed") ||
          errorMessage.includes("server rendered HTML") ||
          errorMessage.includes("hydration-mismatch") ||
          errorMessage.includes("bis_skin_checked") ||
          errorMessage.includes("A tree hydrated but some attributes"))
      ) {
        // Suppress the hydration error - don't log it
        return;
      }

      // For all other errors, use the original console.error
      originalConsoleError.apply(console, args);
    };

    // Cleanup function to restore original console.error
    return () => {
      console.error = originalConsoleError;
    };
  }, []);

  return null; // This component doesn't render anything
}
