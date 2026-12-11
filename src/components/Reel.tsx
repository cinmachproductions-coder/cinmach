"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Hero showreel. Always muted. Plays automatically only when the visitor allows motion;
 * otherwise it rests on the poster frame until they press Play. The labelled control
 * (WCAG 2.2.2) follows the video's real state, and if the file can't load the poster stays
 * and the control is removed.
 */
export function Reel() {
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = v.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.play().catch(() => setPlaying(false));
  }, []);

  const toggle = () => {
    const el = v.current;
    if (!el) return;
    if (el.paused) el.play().catch(() => setPlaying(false));
    else el.pause();
  };

  return (
    <div className="aperture">
      <video
        ref={v}
        className="aperture-video"
        src="/video/hero-reel.mp4"
        poster="/video/hero-reel-poster.jpg"
        muted
        loop
        playsInline
        preload="metadata"
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setFailed(true)}
      />
      {!failed && (
        <button type="button" className="reel-toggle" onClick={toggle} aria-label={playing ? "Pause showreel" : "Play showreel"}>
          {playing ? (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7z" /></svg>
          )}
          <span aria-hidden="true">{playing ? "Pause" : "Play reel"}</span>
        </button>
      )}
    </div>
  );
}
