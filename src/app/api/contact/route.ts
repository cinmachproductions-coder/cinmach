/**
 * Receives contact-form briefs. If RESEND_API_KEY is set, the brief is emailed
 * to CONTACT_TO_EMAIL. Without it the endpoint answers 503, and the form falls
 * back to copying the brief into an email.
 */

import { createHash } from "node:crypto";

type Body = Record<string, unknown>;
const maxBytes = 32 * 1024;
const fieldLimits = { name: 120, email: 200, message: 5000, company: 200, phone: 60, budget: 60, timeline: 60 };

// Best-effort per-instance limit. Keep only bounded, short-lived counters.
const attempts = new Map<string, { count: number; until: number }>();
function retryAfter(email: string) {
  const now = Date.now();
  const id = createHash("sha256").update(email.toLowerCase()).digest("hex");
  for (const [key, bucket] of attempts) {
    if (bucket.until > now) break;
    attempts.delete(key);
  }
  const bucket = attempts.get(id);
  if (!bucket) {
    if (attempts.size >= 2048) attempts.delete(attempts.keys().next().value!);
    attempts.set(id, { count: 1, until: now + 600_000 });
  } else if (++bucket.count > 6) {
    return Math.ceil((bucket.until - now) / 1000);
  }
  return 0;
}

// Count bytes as they arrive, including when Content-Length is absent.
async function readBrief(req: Request) {
  if (Number(req.headers.get("content-length")) > maxBytes) return null;
  const reader = req.body?.getReader();
  if (!reader) throw new Error("Missing body");
  const decoder = new TextDecoder("utf-8", { fatal: true });
  let size = 0, json = "";
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > maxBytes) {
        await reader.cancel();
        return null;
      }
      json += decoder.decode(value, { stream: true });
    }
    const body = JSON.parse(json + decoder.decode());
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error("Invalid body");
    return body as Body;
  } finally {
    reader.releaseLock();
  }
}
const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  if (req.headers.get("sec-fetch-site") === "cross-site") {
    return Response.json({ ok: false, error: "Invalid origin" }, { status: 403 });
  }
  if (req.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
    return Response.json({ ok: false, error: "JSON required" }, { status: 415 });
  }
  let body: Body;
  try {
    const parsed = await readBrief(req);
    if (!parsed) return Response.json({ ok: false, error: "Brief too large" }, { status: 413 });
    body = parsed;
  } catch {
    return Response.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (str(body.website)) return Response.json({ ok: true, accepted: false });

  const invalid = Object.entries(fieldLimits).some(([field, max]) => {
    const value = body[field];
    return value !== undefined && (typeof value !== "string" || value.length > max ||
      (field !== "message" && /[\r\n]/.test(value)));
  });
  if (invalid || (body.svc !== undefined && (!Array.isArray(body.svc) || body.svc.length > 20 ||
    body.svc.some(s => typeof s !== "string" || s.length > 80 || /[\r\n]/.test(s))))) {
    return Response.json({ ok: false, error: "Invalid fields" }, { status: 422 });
  }

  const name = str(body.name, 120);
  const email = str(body.email, 200);
  const message = str(body.message, 5000);
  if (!name || !/^[^@\s,;<>]+@[^@\s,;<>]+\.[^@\s,;<>]+$/.test(email) || !message) {
    return Response.json({ ok: false, error: "Missing required fields" }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "info@cinmachproductions.com";
  // Defaults to the domain verified in Resend; Resend's own onboarding@resend.dev can only deliver to the account owner.
  const from = process.env.CONTACT_FROM_EMAIL || "Cinmach Website <website@cinmachproductions.com>";
  if (!key) return Response.json({ ok: false, error: "Email not configured" }, { status: 503 });

  const suppliedId = req.headers.get("Idempotency-Key");
  if (suppliedId !== null && !/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(suppliedId)) {
    return Response.json({ ok: false, error: "Invalid reference" }, { status: 400 });
  }
  const wait = retryAfter(email);
  if (wait) return Response.json({ ok: false, error: "Please try again later" }, {
    status: 429, headers: { "Retry-After": String(wait) },
  });
  const leadId = suppliedId ?? crypto.randomUUID();
  const svc = Array.isArray(body.svc) ? body.svc.map((s) => str(s, 80)).filter(Boolean).join(", ") : "";
  const rows: [string, string][] = [
    ["Reference", leadId],
    ["Name", name],
    ["Email", email],
    ["Company", str(body.company, 200)],
    ["Phone", str(body.phone, 60)],
    ["Services", svc],
    ["Budget", str(body.budget, 60)],
    ["Timeline", str(body.timeline, 60)],
  ];
  const text = rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n") + `\n\nProject:\n${message}`;
  const html =
    `<h2>New project brief</h2><table>` +
    rows.filter(([, v]) => v).map(([k, v]) => `<tr><td><b>${k}</b></td><td>${esc(v)}</td></tr>`).join("") +
    `</table><p><b>Project</b></p><p>${esc(message).replace(/\n/g, "<br>")}</p>`;

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", "Idempotency-Key": `brief/${leadId}` },
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Project brief — ${name}`, text, html }),
    });
    const id = r.ok && (await r.json())?.id;
    if (typeof id !== "string" || !id.trim()) return Response.json({ ok: false, error: "Send failed" }, { status: 502 });
    return Response.json({ ok: true, accepted: true, leadId });
  } catch {
    return Response.json({ ok: false, error: "Send failed" }, { status: 502 });
  }
}
