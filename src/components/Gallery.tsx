"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

/** Case-study gallery: grid of shots, click to open a native <dialog> lightbox (arrows/Esc). */
export function Gallery({ slug, name, alts, count, landscape }: { slug: string; name: string; alts: string[]; count: number; landscape?: boolean }) {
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

  return (
    <>
      <div className={`case-gallery${landscape ? " wide" : ""}`}>
        {Array.from({ length: count }, (_, n) => (
          <figure className="rv" key={n}>
            <button type="button" className="shot" onClick={() => open(n)} aria-label={`View ${alt(n)} full size`} data-cursor="View">
              <Image src={src(n)} alt={alt(n)} fill sizes="(min-width:960px) 33vw, 50vw" priority={n === 0} />
            </button>
          </figure>
        ))}
      </div>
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
