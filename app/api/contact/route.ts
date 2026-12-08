import { Resend } from "resend";
import { contactSchema, type ContactInput } from "@/lib/validation";
import { rateLimit } from "@/lib/rate-limit";
import { autoReplyEmail, enquiryEmail } from "@/lib/email-templates";

const json = (body: unknown, status = 200, headers?: HeadersInit) =>
  Response.json(body, { status, headers: { "Cache-Control": "no-store", ...headers } });

export async function POST(request: Request) {
  // Reject oversized bodies early.
  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > 20_000) return json({ ok: false, error: "Message is too large." }, 413);

  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "unknown";
  const limited = rateLimit(`contact:${ip}`, { limit: 5, windowMs: 10 * 60 * 1000 });
  if (!limited.ok) {
    return json(
      { ok: false, error: "Too many messages in a short time. Please try again in a few minutes." },
      429,
      { "Retry-After": String(limited.retryAfter) },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  // Honeypot / too-fast submissions: pretend success so bots learn nothing.
  const raw = body as { website?: unknown; elapsed?: unknown };
  if (
    (typeof raw.website === "string" && raw.website.length > 0) ||
    (typeof raw.elapsed === "number" && raw.elapsed < 2500)
  ) {
    return json({ ok: true });
  }

  const parsed = contactSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0]);
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return json({ ok: false, error: "Please check the highlighted fields.", fieldErrors }, 422);
  }
  const data = parsed.data;

  const page = request.headers.get("referer") ?? "";
  const sheetConfigured = Boolean(process.env.GOOGLE_SHEET_WEBHOOK_URL && process.env.GOOGLE_SHEET_SECRET);
  const emailConfigured = Boolean(
    process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL,
  );
  if (!sheetConfigured && !emailConfigured) {
    console.error("[contact] No destination configured: set the Google Sheet and/or Resend env vars");
    return json(
      { ok: false, error: "Our form is temporarily unavailable. Please email or WhatsApp us." },
      503,
    );
  }

  // Save to the sheet and send the email at the same time. Success if at least one works.
  const [saved, emailed] = await Promise.all([
    sheetConfigured ? saveToSheet(data, page) : Promise.resolve(false),
    emailConfigured ? sendEmails(data) : Promise.resolve(false),
  ]);

  if (!saved && !emailed) {
    return json(
      { ok: false, error: "We couldn't send your message. Please try again or email us directly." },
      502,
    );
  }
  return json({ ok: true, emailed });
}

/** Appends a row to the Google Sheet via its Apps Script web app (docs/google-sheet-apps-script.gs). */
async function saveToSheet(data: ContactInput, page: string): Promise<boolean> {
  try {
    const res = await fetch(process.env.GOOGLE_SHEET_WEBHOOK_URL!, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        secret: process.env.GOOGLE_SHEET_SECRET,
        name: data.name,
        email: data.email,
        phone: data.phone ?? "",
        company: data.company ?? "",
        service: data.service,
        message: data.message,
        page,
      }),
      redirect: "follow",
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    const result = (await res.json().catch(() => ({}))) as { ok?: boolean; error?: string };
    if (!res.ok || !result.ok) {
      console.error("[contact] Google Sheet error:", res.status, result.error ?? "unexpected response");
      return false;
    }
    return true;
  } catch (err) {
    console.error("[contact] Google Sheet request failed:", err);
    return false;
  }
}

/** Sends the enquiry to the team and a best-effort auto-reply to the visitor. */
async function sendEmails(data: ContactInput): Promise<boolean> {
  const to = process.env.CONTACT_TO_EMAIL!;
  const from = process.env.CONTACT_FROM_EMAIL!;
  const resend = new Resend(process.env.RESEND_API_KEY);
  const enquiry = enquiryEmail(data);
  const { error } = await resend.emails.send({
    from,
    to: to.split(",").map((s) => s.trim()),
    replyTo: data.email,
    subject: enquiry.subject,
    html: enquiry.html,
    text: enquiry.text,
  });

  if (error) {
    console.error("[contact] Resend error:", error);
    return false;
  }

  // Auto-reply is best-effort: the enquiry has already been delivered.
  const reply = autoReplyEmail(data);
  const { error: replyError } = await resend.emails.send({
    from,
    to: data.email,
    replyTo: to.split(",")[0].trim(),
    subject: reply.subject,
    html: reply.html,
    text: reply.text,
  });
  if (replyError) console.warn("[contact] Auto-reply failed:", replyError);
  return true;
}
