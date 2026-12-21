import Link from "next/link";
import { faq } from "@/content/site";
import { Icon } from "./Icon";

export function Faq({ items = faq, service = "" }: { items?: typeof faq; service?: string }) {
  const middle = Math.ceil(items.length / 2);
  return (
    <div className="faq">
      <div className="faq-head rv">
        <h2 className="d-sm">Frequently asked questions.</h2>
        <Link className="link-arrow" href={service ? `/contact?service=${encodeURIComponent(service)}` : "/contact"}>
          <span className="u">Ask us directly</span>
          <Icon name="ne" />
        </Link>
      </div>
      <div className="faq-columns">
        {[items.slice(0, middle), items.slice(middle)].map((column, index) => (
          <div className="faq-list" key={index}>
            {column.map(({ q, a }) => (
              <details className="faq-item" key={q}>
                <summary>
                  <span>{q}</span>
                  <span className="faq-chevron" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </span>
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
