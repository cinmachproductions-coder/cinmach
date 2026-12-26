"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

export function StudioMotion() {
  const cursor = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useEffect(() => {
    const media = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)");
    let active = true;
    let stop: (() => void) | undefined;
    const configure = () => {
      stop?.();
      stop = undefined;
      if (!media.matches) return;
      // Touch and reduced-motion users never need the pointer implementation.
      void import("./focusCursor").then(({ focusCursor }) => {
        if (active && media.matches && cursor.current && !stop) stop = focusCursor(cursor.current);
      }).catch(() => { /* Keep the native pointer if the optional chunk is unavailable. */ });
    };
    configure();
    media.addEventListener("change", configure);
    return () => { active = false; media.removeEventListener("change", configure); stop?.(); };
  }, [path]);

  return (
    <div className="focus-cursor" ref={cursor} aria-hidden="true">
      <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
        <path d="M10 3H3v7 M22 3h7v7 M3 22v7h7 M29 22v7h-7" />
      </svg>
      <span />
    </div>
  );
}
