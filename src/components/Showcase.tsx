import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { cases, homeShowcase, shotRatio } from "@/content/site";
import { Icon } from "./Icon";

/**
 * Home selected work: each featured project gets its own composition (see `homeShowcase`),
 * with consistent details: number, title, industry, one line, and a link.
 * Frames keep each shot's own proportions, so nothing important is cropped.
 * Projects not featured are listed as links below.
 */
export function Showcase() {
  const featured = homeShowcase
    .map((f) => ({ ...f, c: cases.find((x) => x.slug === f.slug) }))
    .filter((f): f is typeof f & { c: NonNullable<typeof f.c> } => !!f.c);
  const rest = cases.filter((c) => !homeShowcase.some((f) => f.slug === c.slug));

  return (
    <div className="showcase">
      {featured.map(({ c, layout, shots }, i) => {
        const ratios = shots.map((n) => shotRatio(c, n));
        const sum = ratios.reduce((a, b) => a + b, 0);
        const sizes = (k: number) =>
          layout === "wide" ? "(min-width:900px) 62vw, 100vw"
          : layout === "tri" ? "(min-width:900px) 31vw, 100vw"
          : layout === "offset" ? `(min-width:900px) ${k === 0 ? 52 : 42}vw, 100vw`
          : `(min-width:900px) ${Math.round((ratios[k] / sum) * 100)}vw, 100vw`;
        return (
          <Link className={`ws ws-${layout}`} href={`/work/${c.slug}`} key={c.slug} data-cursor="View">
            <div className="ws-meta rv">
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <div>
                <h3>{c.name}</h3>
                <span className="cat">{c.cat}</span>
              </div>
              <p>{c.short}</p>
              <span className="link-arrow"><span className="u">View project</span><Icon name="ne" /></span>
            </div>
            <div className="ws-media">
              {shots.map((n, k) => (
                <span className="ws-img mask" key={n} style={{ "--r": ratios[k] } as CSSProperties}>
                  <Image
                    src={`/img/work/${c.slug}-${n}.jpg`}
                    alt={c.shotAlts?.[n - 1] ? `${c.name}: ${c.shotAlts[n - 1]}` : `${c.name}: ${c.short}`}
                    fill
                    sizes={sizes(k)}
                  />
                </span>
              ))}
            </div>
          </Link>
        );
      })}
      <div className="ws-more rv">
        <span className="eyebrow">More work</span>
        <div className="ws-more-links">
          {rest.map((c) => (
            <Link className="btn btn-secondary" href={`/work/${c.slug}`} key={c.slug}>
              {c.name} <Icon name="ne" />
            </Link>
          ))}
          <Link className="btn btn-primary" href="/work">View all work <Icon name="arrow" /></Link>
        </div>
      </div>
    </div>
  );
}
