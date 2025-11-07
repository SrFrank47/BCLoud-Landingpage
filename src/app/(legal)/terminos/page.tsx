import type { Metadata } from "next";
import { notFound } from "next/navigation";
import LegalDocumentView from "@/components/legal/LegalDocumentView";
import { getLegalDocument } from "@/lib/legal-documents";

const document = (() => {
  const doc = getLegalDocument("terms");
  if (!doc) {
    notFound();
  }
  return doc;
})();

export const metadata: Metadata = {
  title: document.title,
  description: document.summary,
};

export default function TermsPage() {
  return <LegalDocumentView document={document} />;
}
