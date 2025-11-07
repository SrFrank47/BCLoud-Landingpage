import { NextRequest, NextResponse } from "next/server";
import { getLegalDocument, legalDocumentExists } from "@/lib/legal-documents";

export const dynamic = "force-static";

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ document: string }> }
) {
  const { document } = await params;

  if (!legalDocumentExists(document)) {
    return NextResponse.json(
      {
        error: "Documento legal no encontrado",
        available: ["cookies", "terms", "privacy"],
      },
      { status: 404 }
    );
  }

  const payload = getLegalDocument(document);
  return NextResponse.json(payload);
}
