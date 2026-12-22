"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Live 3D bottle laid over a project's first image, which stays as the poster: it shows while loading,
 * without WebGL, if the model fails and for reduced motion.
 */
export function Bottle({ src }: { src: string }) {
  const box = useRef<HTMLSpanElement>(null);
  const [ready, setReady] = useState(false);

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
    el.addEventListener("bottle-failed", stop);
    return () => {
      near.disconnect();
      el.removeEventListener("bottle-failed", stop);
      stop();
    };
  }, [src]);

  return <span ref={box} className={ready ? "bottle on" : "bottle"} aria-hidden="true" />;
}
