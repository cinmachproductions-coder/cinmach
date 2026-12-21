"use client";

import Link from "next/link";
import { useState } from "react";
import { faq } from "@/content/site";
import { Icon } from "./Icon";

export function Faq({ items = faq, service = "" }: { items?: typeof faq; service?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="faq">
      <div className="faq-head rv">
        <span className="eyebrow">Questions</span>
        <h2 className="d-sm">Before we roll.</h2>
        <p className="lead">Short answers to what clients ask first. Anything else, just ask.</p>
        <Link className="link-arrow" href={service ? `/contact?service=${encodeURIComponent(service)}` : "/contact"}>
          <span className="u">Ask us directly</span>
          <Icon name="ne" />
        </Link>
      </div>
      <div className="faq-list rv">
        {items.map((f, i) => {
          const isOpen = open === i;
          return (
            <div className={`faq-item${isOpen ? " open" : ""}`} key={f.q}>
              <h3 style={{ margin: 0 }}>
                <button id={`faq-q${i}`} aria-expanded={isOpen} aria-controls={`faq-a${i}`} onClick={() => setOpen(isOpen ? null : i)}>
                  <span>{f.q}</span>
                  <span className="pm">
                    <Icon name="plus" />
                  </span>
                </button>
              </h3>
              <div className="faq-a" id={`faq-a${i}`} role="region" aria-labelledby={`faq-q${i}`}>
                <div>
                  <p>{f.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
