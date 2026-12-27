import { NextResponse } from "next/server";
import { z } from "zod";

const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100),
  email: z.string().trim().email("Please enter a valid email address."),
  topic: z.string().trim().min(2, "Please select a topic or project type.").max(120),
  budget: z.string().trim().max(120).optional(),
  message: z
    .string()
    .trim()
    .min(10, "Please include a brief description (at least 10 characters).")
    .max(2500),
  source: z.enum(["portfolio-contact", "freelance-enquiry"]).optional(),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);

    if (!parsed.success) {
      const firstError = parsed.error.issues[0]?.message ?? "Invalid submission.";
      return NextResponse.json(
        { ok: false, error: firstError, issues: parsed.error.issues },
        { status: 400 }
      );
    }

    // No external email provider (SMTP/Resend) is configured yet.
    // Return an honest validation confirmation without pretending an email was sent.
    return NextResponse.json({
      ok: true,
      mode: "validated-local-preview",
      receivedAt: new Date().toISOString(),
      summary: {
        name: parsed.data.name,
        topic: parsed.data.topic,
        budget: parsed.data.budget ?? null,
        source: parsed.data.source ?? "portfolio-contact",
      },
      message:
        "Enquiry validated by the /api/contact endpoint (local preview mode). No email transport is configured yet — connect an SMTP/Resend provider and verified recipient email before production deployment.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: "Malformed JSON request payload." },
      { status: 400 }
    );
  }
}
