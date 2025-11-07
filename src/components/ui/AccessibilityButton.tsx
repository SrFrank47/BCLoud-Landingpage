"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Settings, Play, Pause } from "lucide-react";
import { useAccessibility } from "@/contexts/AccessibilityContext";

export default function AccessibilityButton() {
  const [isOpen, setIsOpen] = useState(false);
  const { animationsEnabled, toggleAnimations } = useAccessibility();

  return (
    <>
      {/* Main accessibility button */}
      <div className="fixed bottom-4 left-4 z-50">
        <Button
          variant="outline"
          size="sm"
          className="h-12 w-12 rounded-full bg-white/95 dark:bg-gray-800/95 backdrop-blur-sm border-gray-300 dark:border-gray-600 shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-105"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Opciones de accesibilidad"
          suppressHydrationWarning
        >
          <Settings className="h-5 w-5 text-gray-700 dark:text-gray-300" />
        </Button>
      </div>

      {/* Accessibility panel */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/20 z-40"
            onClick={() => setIsOpen(false)}
            aria-hidden="true"
          />

          {/* Panel */}
          <div className="fixed bottom-20 left-4 z-50 bg-white dark:bg-gray-800 rounded-lg shadow-xl border border-gray-200 dark:border-gray-700 p-4 min-w-[280px] max-w-[calc(100vw-2rem)]">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  Preferencias de accesibilidad
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  className="h-8 w-8 p-0"
                  onClick={() => setIsOpen(false)}
                  aria-label="Cerrar panel"
                >
                  ×
                </Button>
              </div>

              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    {animationsEnabled ? (
                      <Play className="h-4 w-4 text-green-600" />
                    ) : (
                      <Pause className="h-4 w-4 text-red-600" />
                    )}
                    <div>
                      <div className="text-sm font-medium text-gray-900">
                        Animaciones
                      </div>
                      <div className="text-xs text-gray-500">
                        {animationsEnabled ? "Activadas" : "Desactivadas"}
                      </div>
                    </div>
                  </div>

                  <Button
                    variant={animationsEnabled ? "default" : "outline"}
                    size="sm"
                    onClick={toggleAnimations}
                    className="text-xs"
                  >
                    {animationsEnabled ? "Desactivar" : "Activar"}
                  </Button>
                </div>

                <div className="text-xs text-gray-500 border-t pt-2">
                  <p>
                    Las animaciones pueden causar mareos o distracciones. Puedes
                    desactivarlas para una experiencia más cómoda.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
