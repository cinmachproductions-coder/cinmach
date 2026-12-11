"use client";

import Image from "next/image";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

type GalleryProps = {
  slug: string;
  name: string;
  alts: string[];
  count: number;
  landscape?: boolean;
  /** "editorial": uncropped landscape frames. "justified": mixed orientations in equal-height rows (needs rows + ratios). */
  layout?: "editorial" | "justified";
  /** justified: number of shots in each row, in order. */
  rows?: number[];
  /** justified: width / height of each shot. */
  ratios?: number[];
};

/** Case-study gallery: grid of shots, click to open a native <dialog> lightbox (arrows/Esc). */
export function Gallery({ slug, name, alts, count, landscape, layout, rows, ratios }: GalleryProps) {
  const dlg = useRef<HTMLDialogElement>(null);
  const [i, setI] = useState(0);
  const src = (n: number) => `/img/work/${slug}-${n + 1}.jpg`;
  const alt = (n: number) => `${name} — ${alts[n % alts.length]}`;

  const open = (n: number) => {
    setI(n);
    dlg.current?.showModal();
  };
  const step = (d: number) => setI((n) => (n + d + count) % count);

  useEffect(() => {
    const el = dlg.current;
    if (!el) return;
    const key = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    el.addEventListener("keydown", key);
    return () => el.removeEventListener("keydown", key);
  });

  const shot = (n: number, sizes: string, ratio?: number) => (
    <figure className="rv" key={n} style={ratio ? ({ "--r": ratio } as CSSProperties) : undefined}>
      <button type="button" className="shot" onClick={() => open(n)} aria-label={`View ${alt(n)} full size`} data-cursor="View">
        <Image src={src(n)} alt={alt(n)} fill sizes={sizes} priority={n === 0} />
      </button>
    </figure>
  );

  const editorial = layout === "editorial";
  const justified = layout === "justified" && rows && ratios;

  let grid;
  if (justified) {
    // Each row's widths are proportional to the shots' ratios, so every frame in a row has the same height and none is cropped.
    let next = 0;
    grid = (
      <div className="case-gallery justified">
        {rows.map((len, r) => {
          const ids = Array.from({ length: len }, (_, k) => next + k);
          next += len;
          const sum = ids.reduce((s, n) => s + ratios[n], 0);
          return (
            <div className="case-row" key={r}>
              {ids.map((n) => {
                const pct = (ratios[n] / sum) * 100;
                return shot(n, `(min-width:1360px) ${Math.round(pct * 12)}px, (min-width:720px) ${Math.round(pct)}vw, 100vw`, ratios[n]);
              })}
            </div>
          );
        })}
      </div>
    );
  } else {
    grid = (
      <div className={`case-gallery${landscape ? " wide" : ""}${editorial ? " editorial" : ""}`}>
        {Array.from({ length: count }, (_, n) =>
          shot(n, editorial ? (n === 0 ? "(min-width:1360px) 1280px, 100vw" : "(min-width:1360px) 632px, (min-width:720px) 47vw, 100vw") : "(min-width:960px) 33vw, 50vw"),
        )}
      </div>
    );
  }

  return (
    <>
      {grid}
      <dialog className="lightbox" ref={dlg} aria-label={`${name} gallery`} onClick={(e) => e.target === dlg.current && dlg.current?.close()}>
        <img src={src(i)} alt={alt(i)} />
        <span className="timecode lb-count">{String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}</span>
        <button type="button" className="lb-btn lb-close" onClick={() => dlg.current?.close()} aria-label="Close">×</button>
        {count > 1 && (
          <>
            <button type="button" className="lb-btn lb-prev" onClick={() => step(-1)} aria-label="Previous image">‹</button>
            <button type="button" className="lb-btn lb-next" onClick={() => step(1)} aria-label="Next image">›</button>
          </>
        )}
      </dialog>
    </>
  );
}
