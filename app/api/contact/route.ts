import { Resend } from "resend";
import { contactSchema } from "@/lib/validation";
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

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[contact] Missing RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL");
    return json(
      { ok: false, error: "Our form is temporarily unavailable. Please email or WhatsApp us." },
      503,
    );
  }

  const resend = new Resend(apiKey);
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
    return json(
      { ok: false, error: "We couldn't send your message. Please try again or email us directly." },
      502,
    );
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

  return json({ ok: true });
}
