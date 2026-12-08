import type { ContactInput } from "./validation";
import { siteConfig } from "./site-config";

const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

const shell = (inner: string) => `<!doctype html>
<html><body style="margin:0;background:#FAF6F2;font-family:Inter,Segoe UI,Arial,sans-serif;color:#120E12">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#FAF6F2;padding:32px 16px">
<tr><td align="center">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px;background:#ffffff;border:1px solid #E6DED8;border-radius:24px;overflow:hidden">
<tr><td style="background:#120E12;padding:24px 32px">
<span style="font-family:Arial,sans-serif;font-size:20px;font-weight:700;color:#FAF6F2;letter-spacing:-0.02em">${siteConfig.wordmark}</span>
<span style="display:inline-block;width:8px;height:8px;border-radius:2px;background:#C9A45C;margin-left:6px"></span>
</td></tr>
<tr><td style="padding:32px">${inner}</td></tr>
<tr><td style="padding:20px 32px;border-top:1px solid #E6DED8;font-size:12px;color:#6B6168">${siteConfig.name} · ${esc(siteConfig.tagline)} · <a href="${siteConfig.url}" style="color:#B0123B">${siteConfig.url.replace(/^https?:\/\//, "")}</a></td></tr>
</table></td></tr></table></body></html>`;

/** Internal notification sent to CONTACT_TO_EMAIL. */
export function enquiryEmail(d: ContactInput) {
  const rows: [string, string | undefined][] = [
    ["Name", d.name],
    ["Email", d.email],
    ["Phone", d.phone],
    ["Company", d.company],
    ["Service", d.service],
    ["Budget", d.budget],
  ];
  const table = rows
    .filter(([, v]) => v)
    .map(
      ([k, v]) =>
        `<tr><td style="padding:8px 0;color:#6B6168;font-size:13px;width:110px;vertical-align:top">${k}</td><td style="padding:8px 0;font-size:15px">${esc(v!)}</td></tr>`,
    )
    .join("");

  const html = shell(`
<p style="margin:0 0 4px;font-family:monospace;font-size:12px;letter-spacing:.14em;color:#B0123B;text-transform:uppercase">New enquiry</p>
<h1 style="margin:0 0 20px;font-size:24px;letter-spacing:-0.02em">${esc(d.name)}${d.company ? ` · ${esc(d.company)}` : ""}</h1>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${table}</table>
<div style="margin-top:20px;padding:16px;border-radius:14px;background:#FAF6F2;font-size:15px;line-height:24px;white-space:pre-wrap">${esc(d.message)}</div>
<p style="margin:20px 0 0;font-size:13px;color:#6B6168">Reply directly to this email to respond to ${esc(d.name)}.</p>`);

  const text = [
    "New enquiry from rubytes.in",
    "",
    ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`),
    "",
    d.message,
  ].join("\n");

  return {
    subject: `New enquiry: ${d.name}${d.company ? ` (${d.company})` : ""} · ${d.service}`,
    html,
    text,
  };
}

/** Auto-reply sent to the person who submitted the form. */
export function autoReplyEmail(d: ContactInput) {
  const first = d.name.split(" ")[0];
  const html = shell(`
<h1 style="margin:0 0 16px;font-size:24px;letter-spacing:-0.02em">Thanks, ${esc(first)}.</h1>
<p style="margin:0 0 12px;font-size:15px;line-height:24px">Thanks for contacting Rubytes, we'll reply within 1 business day.</p>
<p style="margin:0 0 12px;font-size:15px;line-height:24px">Here's a copy of what you sent us:</p>
<div style="padding:16px;border-radius:14px;background:#FAF6F2;font-size:14px;line-height:22px;white-space:pre-wrap;color:#6B6168"><strong style="color:#120E12">${esc(d.service)} · ${esc(d.budget)}</strong>\n${esc(d.message)}</div>
<p style="margin:20px 0 0;font-size:15px;line-height:24px">Need us sooner? Message us on <a href="https://wa.me/${siteConfig.whatsapp}" style="color:#B0123B">WhatsApp</a>.</p>
<p style="margin:20px 0 0;font-size:15px">The Rubytes team</p>`);

  const text = `Thanks, ${first}.\n\nThanks for contacting Rubytes, we'll reply within 1 business day.\n\nYour message:\n${d.message}\n\nThe Rubytes team\n${siteConfig.url}`;

  return { subject: "Thanks for contacting Rubytes", html, text };
}
