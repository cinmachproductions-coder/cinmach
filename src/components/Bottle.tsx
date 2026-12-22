"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Live 3D bottle laid over a project's first image, which stays as the poster: it shows while loading,
 * without WebGL, if the model fails and for reduced motion.
 */
export function Bottle({ src }: { src: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);
  const [dragged, setDragged] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let bottle: { dispose(): void } | undefined;
    let gone = false;
    const stop = () => {
      gone = true;
      setReady(false);
      bottle?.dispose();
      bottle = undefined;
    };
    const near = new IntersectionObserver((entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      near.disconnect();
      import("@/lib/qayrum-viewer")
        .then(({ createBottle }) => {
          if (!gone) bottle = createBottle(el, src, { onReady: () => !gone && setReady(true) });
        })
        .catch(() => {}); // no WebGL or the script did not load: the poster stays
    }, { rootMargin: "400px" });
    near.observe(el);
    const hideHint = () => setDragged(true);
    el.addEventListener("bottle-failed", stop);
    el.addEventListener("bottle-dragged", hideHint);
    return () => {
      near.disconnect();
      el.removeEventListener("bottle-failed", stop);
      el.removeEventListener("bottle-dragged", hideHint);
      stop();
    };
  }, [src]);

  return (
    <span ref={box} className={ready ? "bottle on" : "bottle"} aria-hidden="true">
      {/* Touch screens only, until the first drag */}
      <span className={dragged ? "bottle-hint done" : "bottle-hint"}>
        <span className="bottle-swipe">
          <svg viewBox="0 0 24 24"><path d="m15 6-6 6 6 6" /></svg>
          <svg className="thumb" viewBox="0 0 24 24"><path d="M18 11v-1a2 2 0 0 0-4 0M14 10V9a2 2 0 0 0-4 0v1M10 9.5V4a2 2 0 0 0-4 0v10M18 11a2 2 0 1 1 4 0v3a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15" /></svg>
          <svg viewBox="0 0 24 24"><path d="m9 6 6 6-6 6" /></svg>
        </span>
        Drag to turn. Tap to open.
      </span>
    </span>
  );
}
