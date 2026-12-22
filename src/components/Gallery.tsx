"use client";

import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import { useEffect, useRef, useState } from "react";
import { Bottle } from "./Bottle";

type GalleryProps = {
  slug: string;
  name: string;
  alts: string[];
  count: number;
  landscape?: boolean;
  /** "justified": mixed orientations in equal-height rows, uncropped (needs rows + ratios). */
  layout?: "justified";
  /** justified: number of shots in each row, in order. */
  rows?: number[];
  /** justified: width / height of each shot. */
  ratios?: number[];
  /** Optional visible caption per shot. */
  captions?: string[];
  /** Interactive 3D model in place of the first shot, which is its poster. */
  model?: string;
  /** Rendered between the lead visual and the rest of the gallery (the project story). */
  children?: ReactNode;
};

/**
 * Case-study gallery. The first group of shots is the project's lead visual; `children`
 * (the brief and approach) sit under it, then the remaining shots. One native <dialog>
 * lightbox (arrow keys, Esc) spans every shot.
 */
export function Gallery({ slug, name, alts, count, landscape, layout, rows, ratios, captions, model, children }: GalleryProps) {
  const dlg = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const touch = useRef<{x: number; y: number} | null>(null);
  const [visible, setVisible] = useState(false);
  const [i, setI] = useState(0);
  const src = (n: number) => `/img/work/${slug}-${n + 1}.jpg`;
  const alt = (n: number) => `${name} — ${alts[n % alts.length]}`;

  const open = (n: number, button: HTMLButtonElement) => {
    trigger.current = button;
    setI(n);
    setVisible(true);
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

  const shot = (n: number, sizes: string, style?: CSSProperties) => n === 0 && model ? (
    <figure className="rv bottle-stage" key={n}>
      <Image src={src(n)} alt={alt(n)} fill sizes={sizes} priority />
      <Bottle src={model} />
    </figure>
  ) : (
    <figure className="rv" key={n} style={style}>
      <button type="button" className="shot" onClick={event => open(n, event.currentTarget)} aria-label={`View ${alt(n)} full size`} data-cursor="Zoom">
        <Image src={src(n)} alt={alt(n)} fill sizes={sizes} priority={n === 0} />
      </button>
    </figure>
  );

  const justified = layout === "justified" && rows && ratios;

  // Split the shots into the lead visual and the rest.
  let lead: ReactNode;
  let rest: ReactNode = null;

  if (justified) {
    // Each row's widths follow the shots' ratios, so every frame in a row has one height and none is cropped.
    let next = 0;
    const rowEls = rows.map((len, r) => {
      const ids = Array.from({ length: len }, (_, k) => next + k);
      next += len;
      const sum = ids.reduce((s, n) => s + ratios[n], 0);
      return (
        <div className="case-row" key={r}>
          {ids.map((n) => {
            const pct = (ratios[n] / sum) * 100;
            return (
              <div className="cell" key={n} style={{ "--r": ratios[n] } as CSSProperties}>
                {shot(n, `(min-width:1360px) ${Math.round(pct * 12)}px, (min-width:720px) ${Math.round(pct)}vw, 100vw`)}
                {captions?.[n] && (
                  <p className="cap">
                    <span className="timecode">{String(n + 1).padStart(2, "0")}</span>
                    {captions[n]}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      );
    });
    lead = <div className="case-gallery justified case-lead">{rowEls[0]}</div>;
    if (rowEls.length > 1) rest = <div className="case-gallery justified">{rowEls.slice(1)}</div>;
  } else {
    // Fixed grids: a short set (or a landscape set) is the lead on its own; longer sets lead with one row of three.
    const leadCount = landscape || count <= 3 ? count : 3;
    const sizes = (n: number) => {
      if (landscape) return n === 0
        ? "(min-width:1352px) 790px, (min-width:960px) 60vw, 95vw"
        : "(min-width:1352px) 395px, (min-width:960px) 30vw, 95vw";
      return "(min-width:1352px) 390px, (min-width:960px) 30vw, 47vw";
    };
    const cls = `case-gallery${landscape ? " wide" : ""}`;
    lead = <div className={`${cls} case-lead`}>{Array.from({ length: leadCount }, (_, n) => shot(n, sizes(n)))}</div>;
    if (count > leadCount) rest = <div className={cls}>{Array.from({ length: count - leadCount }, (_, k) => shot(leadCount + k, sizes(leadCount + k)))}</div>;
  }

  return (
    <>
      {lead}
      {children}
      {rest}
      <dialog className="lightbox" ref={dlg} onClose={() => { setVisible(false); trigger.current?.focus({ preventScroll: true }); }} aria-label={`${name} gallery`} onClick={(e) => e.target === dlg.current && dlg.current?.close()}>
        {visible && <img key={i} src={src(i)} alt={alt(i)}
          onTouchStart={e => {
            const p = e.touches[0];
            touch.current = e.touches.length === 1 ? { x: p.clientX, y: p.clientY } : null;
          }}
          onTouchEnd={e => {
            const p = e.changedTouches[0];
            const start = touch.current;
            touch.current = null;
            if (!start || e.touches.length || !p) return;
            const dx = p.clientX - start.x;
            if (Math.abs(dx) > Math.max(48, 1.5 * Math.abs(p.clientY - start.y))) step(dx < 0 ? 1 : -1);
          }} />}
        <span className="timecode lb-count" aria-live="polite">
          {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
          {captions?.[i] ? ` · ${captions[i]}` : ""}
        </span>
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
