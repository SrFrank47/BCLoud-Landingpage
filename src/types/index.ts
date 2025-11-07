export interface LeadFormData {
  name: string;
  email: string;
  phone: string;
  storeName: string;
  message?: string;
  acceptTerms: boolean;
  acceptMarketing: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  storeName: string;
  content: string;
  rating: number;
  image?: string;
}

export interface Benefit {
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface PricingPlan {
  id: string;
  name: string;
  price: number;
  period: string;
  description: string;
  features: string[];
  popular?: boolean;
  cta: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: "general" | "pricing" | "technical" | "legal";
}

export interface SocialProof {
  totalStores: number;
  totalTransactions: number;
  uptime: number;
  avgSetupTime: string;
}

export interface Integration {
  id: string;
  name: string;
  logo: string;
  category: "payment" | "messaging" | "delivery" | "other";
  description: string;
}
