import Link from "next/link";
import { LegalDocument } from "@/lib/legal-documents";

interface LegalDocumentViewProps {
  document: LegalDocument;
}

const LegalDocumentView: React.FC<LegalDocumentViewProps> = ({ document }) => {
  return (
    <main className="min-h-screen bg-slate-50 py-16 dark:bg-gray-950">
      <div className="mx-auto max-w-4xl px-6">
        <header className="mb-12 space-y-4">
          <p className="text-sm font-medium uppercase tracking-wide text-blue-600 dark:text-blue-400">
            Documento legal
          </p>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            {document.title}
          </h1>
          <p className="text-base text-gray-600 dark:text-gray-300">
            {document.summary}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Última actualización: {document.updatedAt}
          </p>
        </header>

        <article className="space-y-12 rounded-3xl bg-white p-8 shadow-xl ring-1 ring-slate-100 dark:bg-gray-900 dark:ring-gray-800">
          {document.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
                {section.heading}
              </h2>
              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={`${section.heading}-${index}`}
                  className="text-base leading-relaxed text-gray-700 dark:text-gray-300"
                >
                  {paragraph}
                </p>
              ))}
            </section>
          ))}

          <footer className="rounded-2xl bg-blue-50 p-6 text-sm text-blue-900 dark:bg-blue-500/10 dark:text-blue-100">
            ¿Tienes dudas sobre este documento? Escríbenos a{" "}
            <a
              href="mailto:legal@bcloud.shop"
              className="font-medium underline decoration-blue-400 decoration-2 underline-offset-4"
            >
              legal@bcloud.shop
            </a>{" "}
            y nuestro equipo legal te ayudará.
          </footer>
        </article>

        <nav className="mt-16 flex flex-wrap gap-4 text-sm text-blue-600 dark:text-blue-400">
          <Link href="/" className="hover:underline">
            ← Volver al inicio
          </Link>
          <Link href="/terminos" className="hover:underline">
            Términos y condiciones
          </Link>
          <Link href="/privacidad" className="hover:underline">
            Política de privacidad
          </Link>
          <Link href="/cookies" className="hover:underline">
            Política de cookies
          </Link>
        </nav>
      </div>
    </main>
  );
};

export default LegalDocumentView;
