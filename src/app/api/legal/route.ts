import { NextResponse } from "next/server";
import { getAllLegalDocuments } from "@/lib/legal-documents";

export const dynamic = "force-static";

export async function GET() {
  const documents = getAllLegalDocuments().map((doc) => ({
    slug: doc.slug,
    title: doc.title,
    summary: doc.summary,
    updatedAt: doc.updatedAt,
  }));

  return NextResponse.json({ documents });
}
