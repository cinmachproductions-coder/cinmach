"use client";

import { useRef, useState, type FormEvent } from "react";
import { budgets, contactServices, site, timelines } from "@/content/site";
import { CopyButton } from "./CopyButton";
import { Icon } from "./Icon";

type Errors = Partial<Record<"name" | "email" | "message", boolean>>;

function buildBrief(d: FormData) {
  const svc = d.getAll("svc").join(", ") || "Not specified";
  return [
    "New project brief — Cinmach Productions",
    "",
    `Name: ${d.get("name")}`,
    `Email: ${d.get("email")}`,
    d.get("company") ? `Company: ${d.get("company")}` : null,
    d.get("phone") ? `Phone: ${d.get("phone")}` : null,
    `Services: ${svc}`,
    `Budget: ${d.get("budget") || "Not specified"}`,
    `Timeline: ${d.get("timeline") || "Not specified"}`,
    "",
    "Project:",
    String(d.get("message")),
  ]
    .filter((l) => l !== null)
    .join("\n");
}

export function ContactForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback">("idle");
  const [brief, setBrief] = useState("");
  const [firstName, setFirstName] = useState("");

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const d = new FormData(form);
    const name = String(d.get("name") || "").trim();
    const email = String(d.get("email") || "").trim();
    const message = String(d.get("message") || "").trim();
    const next: Errors = {
      name: !name,
      email: !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email),
      message: !message,
    };
    setErrors(next);
    const firstBad = (["name", "email", "message"] as const).find((k) => next[k]);
    if (firstBad) {
      (form.elements.namedItem(firstBad) as HTMLElement | null)?.focus();
      return;
    }
    const text = buildBrief(d);
    setBrief(text);
    setFirstName(name.split(" ")[0]);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...Object.fromEntries(d.entries()), svc: d.getAll("svc") }),
      });
      setStatus(res.ok ? "sent" : "fallback");
    } catch {
      setStatus("fallback");
    }
  };

  const clear = (k: keyof Errors) => errors[k] && setErrors((e) => ({ ...e, [k]: false }));

  if (status === "sent") {
    return (
      <div className="sent" role="status">
        <span className="eyebrow">Brief received</span>
        <h3 className="h3">Thanks, {firstName}. We’ll reply within one business day.</h3>
        <p className="muted" style={{ margin: 0 }}>
          A copy of what you sent is below. For anything urgent, message us on WhatsApp at{" "}
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer"><b>{site.phone}</b></a>.
        </p>
        <pre>{brief}</pre>
      </div>
    );
  }

  if (status === "fallback") {
    const mailto = `mailto:${site.email}?subject=${encodeURIComponent("Project brief — " + firstName)}&body=${encodeURIComponent(brief)}`;
    const wa = `${site.whatsapp}?text=${encodeURIComponent(brief)}`;
    return (
      <div className="sent" role="status">
        <span className="eyebrow">Brief ready</span>
        <h3 className="h3">Thanks, {firstName}. Your brief is ready to send.</h3>
        <p className="muted" style={{ margin: 0 }}>Send it by email or WhatsApp and we’ll reply within one business day.</p>
        <pre>{brief}</pre>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a className="btn btn-primary btn-sm" href={mailto}>Send by email</a>
          <a className="btn btn-secondary btn-sm" href={wa} target="_blank" rel="noopener noreferrer">Send on WhatsApp</a>
          <CopyButton text={brief} label="Copy brief" className="btn btn-secondary btn-sm" />
        </div>
      </div>
    );
  }

  return (
    <form className="form" ref={formRef} noValidate onSubmit={onSubmit}>
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Leave this empty</label>
        <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="row2">
        <div className={`field${errors.name ? " invalid" : ""}`}>
          <label htmlFor="f-name">Full name <span className="req">*</span></label>
          <input id="f-name" name="name" autoComplete="name" placeholder="Your name" required aria-invalid={!!errors.name} aria-describedby="e-name" onInput={() => clear("name")} />
          <span className="err" id="e-name">Enter your name.</span>
        </div>
        <div className={`field${errors.email ? " invalid" : ""}`}>
          <label htmlFor="f-email">Work email <span className="req">*</span></label>
          <input id="f-email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="name@company.com" required aria-invalid={!!errors.email} aria-describedby="e-email" onInput={() => clear("email")} />
          <span className="err" id="e-email">Enter an email like name@company.com.</span>
        </div>
      </div>
      <div className="row2">
        <div className="field">
          <label htmlFor="f-company">Company / brand</label>
          <input id="f-company" name="company" autoComplete="organization" placeholder="Brand name" />
        </div>
        <div className="field">
          <label htmlFor="f-phone">Phone / WhatsApp</label>
          <input id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+973 …" />
        </div>
      </div>
      <div className="field">
        <span className="lbl" id="svc-lbl">What do you need?</span>
        <div className="chips-pick" role="group" aria-labelledby="svc-lbl">
          {contactServices.map((s, i) => (
            <label key={s}>
              <input type="checkbox" id={`f-svc-${i}`} name="svc" value={s} />
              <span>{s}</span>
            </label>
          ))}
        </div>
      </div>
      <div className="row2">
        <div className="field">
          <label htmlFor="f-budget">Budget range</label>
          <select id="f-budget" name="budget" defaultValue="">
            <option value="">Select a range</option>
            {budgets.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div className="field">
          <label htmlFor="f-time">Timeline</label>
          <select id="f-time" name="timeline" defaultValue="">
            <option value="">Select a timeline</option>
            {timelines.map((t) => <option key={t}>{t}</option>)}
          </select>
        </div>
      </div>
      <div className={`field${errors.message ? " invalid" : ""}`}>
        <label htmlFor="f-msg">Tell us about the project <span className="req">*</span></label>
        <textarea id="f-msg" name="message" placeholder="Goals, audience, channels, dates…" required aria-invalid={!!errors.message} aria-describedby="e-msg" onInput={() => clear("message")} />
        <span className="err" id="e-msg">Add a few lines about the project.</span>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
        <button className="btn btn-primary btn-xl glow magnetic" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send my brief"} <Icon name="arrow" />
        </button>
        <p className="form-note">We reply within one business day.</p>
      </div>
    </form>
  );
}
