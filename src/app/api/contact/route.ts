import { NextResponse } from "next/server";

/**
 * Receives contact-form briefs. If RESEND_API_KEY is set, the brief is emailed
 * to CONTACT_TO_EMAIL. Without it the endpoint answers 503, and the form falls
 * back to opening email with the brief pre-filled.
 */

type Body = Record<string, unknown>;
const str = (v: unknown, max = 2000) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function POST(req: Request) {
  let body: Body;
  try {
    body = await req.json();
    if (!body || typeof body !== "object" || Array.isArray(body)) throw new Error();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: bots fill hidden fields. Pretend success.
  if (str(body.website)) return NextResponse.json({ ok: true, accepted: false });

  const name = str(body.name, 120);
  const email = str(body.email, 200);
  const message = str(body.message, 5000);
  if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || !message) {
    return NextResponse.json({ ok: false, error: "Missing required fields" }, { status: 422 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL || "info@cinmachproductions.com";
  // Defaults to the domain verified in Resend; Resend's own onboarding@resend.dev can only deliver to the account owner.
  const from = process.env.CONTACT_FROM_EMAIL || "Cinmach Website <website@cinmachproductions.com>";
  if (!key) return NextResponse.json({ ok: false, error: "Email not configured" }, { status: 503 });

  const svc = Array.isArray(body.svc) ? body.svc.map((s) => str(s, 80)).filter(Boolean).join(", ") : "";
  const rows: [string, string][] = [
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
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: email, subject: `Project brief — ${name}`, text, html }),
    });
    const id = r.ok && (await r.json())?.id;
    if (typeof id !== "string" || !id.trim()) return NextResponse.json({ ok: false, error: "Send failed" }, { status: 502 });
    return NextResponse.json({ ok: true, accepted: true });
  } catch {
    return NextResponse.json({ ok: false, error: "Send failed" }, { status: 502 });
  }
}
