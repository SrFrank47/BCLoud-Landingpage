import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Registro Exitoso - BCLoud",
  description:
    "Tu cuenta de BCLoud ha sido creada exitosamente. Revisa tu email para activar tu tienda online.",
  robots: {
    index: false,
    follow: false,
  },
  alternates: {
    canonical: "/register-success",
  },
};

export default function RegisterSuccessLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

