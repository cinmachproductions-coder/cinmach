"use client";

import { useEffect, useRef, useState } from "react";

/** Hero showreel with a pause control (WCAG 2.2.2) and a poster frame for instant paint. */
export function Reel() {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      v.current?.pause();
      setPlaying(false);
    }
  }, []);

  const toggle = () => {
    const el = v.current;
    if (!el) return;
    if (el.paused) el.play(); else el.pause();
    setPlaying(!el.paused);
  };

  return (
    <div className="aperture">
      <video ref={v} className="aperture-video" src="/video/hero-reel.mp4" poster="/video/hero-reel-poster.jpg" autoPlay muted loop playsInline preload="auto" aria-hidden="true" />
      <button type="button" className="reel-toggle" onClick={toggle} aria-label={playing ? "Pause showreel" : "Play showreel"}>
        {playing ? (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" /></svg>
        ) : (
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7z" /></svg>
        )}
      </button>
    </div>
  );
}
