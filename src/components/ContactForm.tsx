"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { budgets, contactServices, site, timelines } from "@/content/site";
import { track } from "./Analytics";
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

export function ContactForm({ directDelivery, serviceNames, projects }: {
  directDelivery: boolean;
  serviceNames: string[];
  projects: { slug: string; name: string }[];
}) {
  const pending = useRef(false);
  const started = useRef(false);
  // Keep the reference stable on retry. Edited briefs get a new reference.
  const attempt = useRef<{ payload: string; id: string } | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback">("idle");
  const [brief, setBrief] = useState("");
  const [firstName, setFirstName] = useState("");

  const [selected, setSelected] = useState("");
  const summary = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const service = serviceNames.find(name => name === query.get("service"));
    const project = projects.find(item => item.slug === query.get("project"));
    setSelected(service ?? (project ? `Similar to ${project.name}` : ""));
  }, [serviceNames, projects]);

  useEffect(() => {
    if (status === "sent" || status === "fallback") {
      summary.current?.focus({ preventScroll: true });
      summary.current?.scrollIntoView({ block: "start" });
    }
  }, [status]);

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (pending.current || status === "sent") return;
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
      track("form_validation_error", { field: firstBad });
      (form.elements.namedItem(firstBad) as HTMLElement | null)?.focus();
      return;
    }
    const text = buildBrief(d);
    setBrief(text);
    setFirstName(name.split(" ")[0]);
    if (!directDelivery) {
      track("contact_form_fallback");
      setStatus("fallback");
      return;
    }
    pending.current = true;
    setStatus("sending");
    try {
      const payload = JSON.stringify({ ...Object.fromEntries(d.entries()), svc: d.getAll("svc") });
      if (attempt.current?.payload !== payload) {
        attempt.current = { payload, id: crypto.randomUUID() };
      }
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", "Idempotency-Key": attempt.current.id },
        body: payload,
        signal: AbortSignal.timeout(18000),
      });
      const result = res.ok ? await res.json() : null;
      const accepted = result?.accepted === true && result.leadId === attempt.current.id;
      setStatus(accepted ? "sent" : "fallback");
      if (accepted) track("contact_form_submit", { lead_id: result.leadId });
      else track("contact_form_fallback");
    } catch {
      setStatus("fallback");
      track("contact_form_fallback");
    } finally {
      pending.current = false;
    }
  };

  const clear = (k: keyof Errors) => errors[k] && setErrors((e) => ({ ...e, [k]: false }));

  if (status === "sent") {
    return (
      <div ref={summary} tabIndex={-1} className="sent" data-clarity-mask="true" role="status">
        <span className="eyebrow">Brief submitted</span>
        <p className="timecode">Reference {attempt.current?.id}</p>
        <h2 className="h3">Thanks, {firstName}.</h2>
        <ol className="next-steps">
          <li><b>Our team reviews your brief</b> and follows up by email.</li>
          <li><b>A short call</b>, about 20 minutes: the goal, who it’s for, the dates, a budget range.</li>
          <li><b>A one-page scope</b>: goal, deliverables, timeline, review rounds, what you provide.</li>
          <li><b>Then a quote.</b> Say yes, adjust it, or not now. No chasing.</li>
        </ol>
        <p className="muted" style={{ margin: 0 }}>
          A copy of what you sent is below. For anything urgent, email us at{" "}
          <a href={`mailto:${site.email}`}><b>{site.email}</b></a>.
        </p>
        <pre>{brief}</pre>
      </div>
    );
  }

  const fallback = () => {
    const mailto = `mailto:${site.email}`;
    return (
      <div ref={summary} tabIndex={-1} className="sent" data-clarity-mask="true" role="status">
        <span className="eyebrow">Brief ready</span>
        <h2 className="h3">Your brief is ready, {firstName}.</h2>
        <p className="muted" style={{ margin: 0 }}>{directDelivery ? "We couldn’t confirm delivery. Retry the same brief or send it by email." : "Your brief hasn’t been sent yet."} Copy it below and paste it into an email to {site.email}.</p>
        <pre>{brief}</pre>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a className="btn btn-primary btn-sm" href={mailto}>Open email app</a>
          {directDelivery && <button type="button" className="btn btn-secondary btn-sm"
            onClick={() => formRef.current?.requestSubmit()}>Retry sending</button>}
          <button type="button" className="btn btn-secondary btn-sm" onClick={() => {
            setStatus("idle");
            requestAnimationFrame(() => formRef.current?.querySelector("textarea")?.focus());
          }}>Edit brief</button>
          <CopyButton text={brief} label="Copy brief" className="btn btn-secondary btn-sm" />
        </div>
      </div>
    );
  }

  return (
    <>
    {status === "fallback" && fallback()}
    <form id="brief" method="post" data-clarity-mask="true" onInput={() => {
      if (!started.current) {
        started.current = true;
        track("form_start");
      }
    }} className="form" hidden={status === "fallback"} ref={formRef} noValidate onSubmit={onSubmit}>
      <h2 className="brief-heading"><span>01</span>Your details</h2>
      <div className="hp" aria-hidden="true">
        <label htmlFor="f-website">Leave this empty</label>
        <input id="f-website" name="website" tabIndex={-1} autoComplete="off" />
      </div>
      <div className="row2">
        <div className={`field${errors.name ? " invalid" : ""}`}>
          <label htmlFor="f-name">Full name <span className="req">*</span></label>
          <input maxLength={120} id="f-name" name="name" autoComplete="name" placeholder="Your name" required aria-invalid={!!errors.name} aria-describedby="e-name" onInput={() => clear("name")} />
          <span className="err" id="e-name">Enter your name.</span>
        </div>
        <div className={`field${errors.email ? " invalid" : ""}`}>
          <label htmlFor="f-email">Email <span className="req">*</span></label>
          <input maxLength={200} id="f-email" name="email" type="email" inputMode="email" autoComplete="email" placeholder="name@company.com" required aria-invalid={!!errors.email} aria-describedby="e-email" onInput={() => clear("email")} />
          <span className="err" id="e-email">Enter an email like name@company.com.</span>
        </div>
      </div>
      <div className="row2">
        <div className="field">
          <label htmlFor="f-company">Company / brand</label>
          <input maxLength={200} id="f-company" name="company" autoComplete="organization" placeholder="Brand name" />
        </div>
        <div className="field">
          <label htmlFor="f-phone">Phone / WhatsApp</label>
          <input maxLength={60} id="f-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" placeholder="+973 …" />
        </div>
      </div>
      <h2 className="brief-heading"><span>02</span>The project</h2>
      <div className="field">
        <span className="lbl" id="svc-lbl">What do you need?</span>
        <div className="chips-pick" role="group" aria-labelledby="svc-lbl">
          {selected && (
            <label key={selected}>
              <input type="checkbox" name="svc" value={selected} defaultChecked />
              <span>{selected}</span>
            </label>
          )}
          {contactServices.filter(s => s !== selected).map((s, i) => (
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
        <textarea maxLength={5000} id="f-msg" name="message" placeholder="Goals, audience, channels, dates…" required aria-invalid={!!errors.message} aria-describedby="e-msg" onInput={() => clear("message")} />
        <span className="err" id="e-msg">Add a few lines about the project.</span>
      </div>
      <p className="form-note">We use your details to respond to this enquiry. <a href="/privacy">Privacy policy</a></p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 16, alignItems: "center" }}>
        <button className="btn btn-primary btn-xl glow magnetic" type="submit" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : directDelivery ? "Send my brief" : "Prepare my brief"} <Icon name="arrow" />
        </button>
        <p className="form-note">{directDelivery ? "We’ll review your brief and follow up by email." : "Review your brief before sending it by email."}</p>
      </div>
    </form>
    </>
  );
}
