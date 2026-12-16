import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

const RATE_LIMIT_MAX = 5;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

const HTML_ESCAPES: Record<string, string> = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;",
};

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => HTML_ESCAPES[char] ?? char);

function getClientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  const ip = forwarded?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown";
  return ip;
}

function isRateLimited(key: string) {
  const now = Date.now();
  if (rateLimitStore.size > 1000) {
    for (const [entryKey, entry] of rateLimitStore) {
      if (entry.resetAt <= now) rateLimitStore.delete(entryKey);
    }
  }

  const entry = rateLimitStore.get(key);
  if (!entry || entry.resetAt <= now) {
    rateLimitStore.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX;
}

export async function POST(request: Request) {
  try {
    if (isRateLimited(getClientKey(request))) {
      return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
    }

    let body: unknown;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
    }

    const { name, email, message, website } = body as Record<string, unknown>;

    // Honeypot field: real users never fill it. Pretend success for bots.
    if (typeof website === "string" && website.trim() !== "") {
      return NextResponse.json({ success: true });
    }

    // Server-side validation
    if (typeof name !== "string" || name.trim().length < 2 || name.trim().length > 100) {
      return NextResponse.json({ error: "Name must be between 2 and 100 characters." }, { status: 400 });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (typeof email !== "string" || email.length > 254 || !emailRegex.test(email.trim())) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    if (typeof message !== "string" || message.trim().length < 10 || message.trim().length > 5000) {
      return NextResponse.json({ error: "Message must be between 10 and 5000 characters." }, { status: 400 });
    }

    const safeName = name.trim();
    const safeEmail = email.trim();
    const safeMessage = message.trim();
    const subjectName = safeName.replace(/[\r\n]+/g, " ");

    // Send email via Resend
    const data = await resend.emails.send({
      from: "info@heyzain.dev",
      to: "zainali.portfolio@gmail.com",
      replyTo: safeEmail,
      subject: `New Message from ${subjectName} (Portfolio)`,
      html: `
        <div style="font-family: sans-serif; padding: 20px; line-height: 1.6; color: #111; max-width: 600px; margin: 0 auto; border: 1px solid #e5e7eb; border-radius: 8px;">
          <h2 style="border-bottom: 1px solid #e5e7eb; padding-bottom: 10px; color: #1f2937;">New Portfolio Contact Message</h2>
          <p style="margin-top: 15px;"><strong>Name:</strong> ${escapeHtml(safeName)}</p>
          <p><strong>Email:</strong> <a href="mailto:${escapeHtml(safeEmail)}" style="color: #2563eb; text-decoration: none;">${escapeHtml(safeEmail)}</a></p>
          <p style="margin-top: 20px; font-weight: bold; color: #4b5563;">Message:</p>
          <div style="background: #f9fafb; border: 1px solid #e5e7eb; padding: 15px; border-radius: 6px; font-family: monospace; white-space: pre-wrap; font-size: 14px; color: #374151;">${escapeHtml(safeMessage)}</div>
          <hr style="border: 0; border-top: 1px solid #e5e7eb; margin: 25px 0;" />
          <p style="font-size: 11px; color: #9ca3af; text-align: center;">This message was submitted via the contact form on heyzain.dev.</p>
        </div>
      `,
    });

    if (data.error) {
      console.error("Resend API returned error:", data.error);
      return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    console.error("Contact Form API Error:", error);
    return NextResponse.json({ error: "Failed to send email." }, { status: 500 });
  }
}
