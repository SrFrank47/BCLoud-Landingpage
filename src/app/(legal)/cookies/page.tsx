import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalDocumentView from "@/components/legal/LegalDocumentView";
import { getLegalDocument } from "@/lib/legal-documents";

const document = (() => {
  const doc = getLegalDocument("cookies");
  if (!doc) {
    notFound();
  }
  return doc;
})();

export const metadata: Metadata = {
  title: document.title,
  description: document.summary,
  alternates: {
    canonical: "/cookies",
  },
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    title: `${document.title} | BCLoud`,
    description: document.summary,
    type: "article",
    url: "/cookies",
  },
};

export default function CookiesPage() {
  return <LegalDocumentView document={document} />;
}
