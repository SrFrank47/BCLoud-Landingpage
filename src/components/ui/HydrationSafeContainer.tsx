"use client";

import React, { useEffect, useState } from "react";

interface HydrationSafeContainerProps {
  children: React.ReactNode;
}

/**
 * A container that prevents hydration mismatches by only rendering children on the client side
 * after hydration is complete. This is useful when browser extensions modify the DOM.
 */
export const HydrationSafeContainer: React.FC<HydrationSafeContainerProps> = ({
  children,
}) => {
  const [isHydrated, setIsHydrated] = useState(false);

  useEffect(() => {
    setIsHydrated(true);
  }, []);

  if (!isHydrated) {
    return null;
  }

  return <>{children}</>;
};

export default HydrationSafeContainer;
