import React from "react";

interface SafeDivProps extends React.HTMLAttributes<HTMLDivElement> {
  children?: React.ReactNode;
}

/**
 * A div component that suppresses hydration warnings.
 * Use this for divs that might be modified by browser extensions
 * or other external scripts that add attributes like bis_skin_checked.
 */
export const SafeDiv: React.FC<SafeDivProps> = ({ children, ...props }) => {
  return (
    <div suppressHydrationWarning {...props}>
      {children}
    </div>
  );
};

export default SafeDiv;
