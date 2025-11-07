import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

// Lead validation schema
const leadSchema = z.object({
  name: z.string().min(2).max(50),
  email: z.string().email().max(100),
  phone: z.string().min(8).max(15),
  storeName: z.string().min(2).max(100),
  message: z.string().max(500).optional(),
  acceptTerms: z.boolean().refine((val) => val === true),
  acceptMarketing: z.boolean().optional(),
  captchaToken: z.string().min(1),
  timestamp: z.string(),
  source: z.string(),
});

// Rate limiting (simple in-memory storage for demo)
const submissions = new Map<string, number[]>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000; // 15 minutes
  const maxAttempts = 5;

  if (!submissions.has(ip)) {
    submissions.set(ip, []);
  }

  const userSubmissions = submissions.get(ip)!;
  const recentSubmissions = userSubmissions.filter(
    (time) => now - time < windowMs
  );

  submissions.set(ip, recentSubmissions);

  return recentSubmissions.length >= maxAttempts;
}

async function verifyHCaptcha(token: string): Promise<boolean> {
  if (process.env.NODE_ENV === "development") {
    return true; // Skip verification in development
  }

  try {
    const response = await fetch("https://hcaptcha.com/siteverify", {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: new URLSearchParams({
        secret: process.env.HCAPTCHA_SECRET_KEY || "",
        response: token,
      }),
    });

    const data = await response.json();
    return data.success;
  } catch (error) {
    console.error("hCaptcha verification error:", error);
    return false;
  }
}

export async function POST(request: NextRequest) {
  try {
    // Get client IP for rate limiting
    const ip =
      request.headers.get("x-forwarded-for") ||
      request.headers.get("x-real-ip") ||
      "unknown";

    // Check rate limiting
    if (isRateLimited(ip)) {
      return NextResponse.json(
        { error: "Demasiados intentos. Intenta nuevamente en 15 minutos." },
        { status: 429 }
      );
    }

    // Parse and validate request body
    const body = await request.json();
    const validatedData = leadSchema.parse(body);

    // Verify hCaptcha
    const isValidCaptcha = await verifyHCaptcha(validatedData.captchaToken);
    if (!isValidCaptcha) {
      return NextResponse.json(
        { error: "Verificación CAPTCHA fallida. Intenta nuevamente." },
        { status: 400 }
      );
    }

    // Record submission for rate limiting
    const now = Date.now();
    if (!submissions.has(ip)) {
      submissions.set(ip, []);
    }
    submissions.get(ip)!.push(now);

    // Here you would typically:
    // 1. Save to database
    // 2. Send notification email
    // 3. Add to CRM/marketing automation
    // 4. Send WhatsApp message to sales team

    console.log("New lead received:", {
      name: validatedData.name,
      email: validatedData.email,
      storeName: validatedData.storeName,
      phone: validatedData.phone,
      timestamp: validatedData.timestamp,
      source: validatedData.source,
      marketing: validatedData.acceptMarketing,
    });

    // Simulate processing delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Return success response
    return NextResponse.json({
      success: true,
      message: "Lead registrado exitosamente",
      leadId: `lead_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
    });
  } catch (error) {
    console.error("Lead submission error:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          error: "Datos inválidos",
          details: error.issues.map((err: z.ZodIssue) => ({
            field: err.path.join("."),
            message: err.message,
          })),
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      { error: "Error interno del servidor" },
      { status: 500 }
    );
  }
}

// Handle OPTIONS for CORS
export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
    },
  });
}
