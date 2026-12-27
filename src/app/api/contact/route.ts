import { NextResponse } from "next/server";
import { getCloudflareContext } from "@opennextjs/cloudflare";
import { z } from "zod";
import { PROFILE } from "@/data/profile";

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

function escapeHtml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

async function getSecret(key: string): Promise<string | undefined> {
  const fromProcess = process.env[key];
  if (fromProcess && fromProcess.trim().length > 0) {
    return fromProcess.trim();
  }
  try {
    const ctx = await getCloudflareContext({ async: true });
    const envRecord = ctx?.env as unknown as Record<string, unknown> | undefined;
    const val = envRecord?.[key];
    if (typeof val === "string" && val.trim().length > 0) {
      return val.trim();
    }
  } catch {
    // Not running inside a Cloudflare Workers request context (e.g. local next start).
  }
  return undefined;
}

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

    const { name, email, topic, budget, message, source } = parsed.data;
    const resendApiKey = await getSecret("RESEND_API_KEY");
    const recipient =
      (await getSecret("CONTACT_TO_EMAIL")) ?? PROFILE.contacts.email.value;
    const sender =
      (await getSecret("CONTACT_FROM_EMAIL")) ??
      "Portfolio Contact <onboarding@resend.dev>";

    if (!resendApiKey) {
      return NextResponse.json(
        {
          ok: false,
          error: `Email delivery isn't configured on this server yet. Please email me directly at ${PROFILE.contacts.email.value}.`,
        },
        { status: 503 }
      );
    }

    const sourceLabel =
      source === "freelance-enquiry" ? "Freelance Enquiry" : "Portfolio Contact";
    const subject = `[${sourceLabel}] ${topic} — ${name}`;

    const textLines = [
      `New message via ${sourceLabel}`,
      "",
      `Name: ${name}`,
      `Email: ${email}`,
      `Topic: ${topic}`,
      ...(budget ? [`Budget: ${budget}`] : []),
      "",
      "Message:",
      message,
    ];

    const html = `
      <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif; color: #111111; line-height: 1.6; max-width: 600px;">
        <h2 style="margin: 0 0 16px; font-size: 18px; border-bottom: 1px solid #DADADA; padding-bottom: 10px;">
          ${escapeHtml(sourceLabel)} — ${escapeHtml(topic)}
        </h2>
        <p style="margin: 0 0 6px;"><strong>Name:</strong> ${escapeHtml(name)}</p>
        <p style="margin: 0 0 6px;"><strong>Email:</strong> <a href="mailto:${escapeHtml(email)}" style="color: #111111;">${escapeHtml(email)}</a></p>
        <p style="margin: 0 0 6px;"><strong>Topic:</strong> ${escapeHtml(topic)}</p>
        ${budget ? `<p style="margin: 0 0 6px;"><strong>Budget:</strong> ${escapeHtml(budget)}</p>` : ""}
        <div style="margin-top: 16px; padding: 14px 16px; background: #FAFAFA; border: 1px solid #DADADA; border-radius: 10px; white-space: pre-wrap;">${escapeHtml(message)}</div>
      </div>
    `;

    const resendResponse = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${resendApiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: sender,
        to: [recipient],
        reply_to: email,
        subject,
        text: textLines.join("\n"),
        html,
      }),
    });

    if (!resendResponse.ok) {
      const errText = await resendResponse.text();
      console.error("Resend API error:", resendResponse.status, errText);
      return NextResponse.json(
        {
          ok: false,
          error: `Couldn't send your message right now. Please email me directly at ${PROFILE.contacts.email.value}.`,
        },
        { status: 502 }
      );
    }

    const result = (await resendResponse.json()) as { id?: string };

    return NextResponse.json({
      ok: true,
      mode: "sent",
      id: result.id ?? null,
      receivedAt: new Date().toISOString(),
      message: `Message sent! Thanks, ${name} — I'll reply to ${email} soon.`,
    });
  } catch (err) {
    console.error("Contact route error:", err);
    return NextResponse.json(
      { ok: false, error: "Malformed JSON request payload." },
      { status: 400 }
    );
  }
}
