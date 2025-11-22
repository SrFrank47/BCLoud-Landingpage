import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPhoneNumber(phone: string): string {
  // Remove all non-digits
  const digits = phone.replace(/\D/g, "");

  // Chilean phone format: +56 9 XXXX XXXX
  if (digits.startsWith("569") && digits.length === 11) {
    return `+${digits.slice(0, 2)} ${digits.slice(2, 3)} ${digits.slice(
      3,
      7
    )} ${digits.slice(7)}`;
  }

  // If starts with 9 (mobile), add country code
  if (digits.startsWith("9") && digits.length === 9) {
    return `+56 ${digits.slice(0, 1)} ${digits.slice(1, 5)} ${digits.slice(5)}`;
  }

  return phone;
}

export function generateWhatsAppLink(phone: string, message: string): string {
  const formattedPhone = phone.replace(/\D/g, "");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/56${formattedPhone}?text=${encodedMessage}`;
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat("es-CL", {
    style: "currency",
    currency: "CLP",
    minimumFractionDigits: 0,
  }).format(amount);
}

export function generateStructuredData(
  type:
    | "Organization"
    | "SoftwareApplication"
    | "FAQPage"
    | "Product"
    | "Service"
    | "BreadcrumbList",
  data: Record<string, unknown>
) {
  const baseData = {
    "@context": "https://schema.org",
    "@type": type,
  };

  return JSON.stringify({ ...baseData, ...data });
}
