"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";

const poster = "/video/v1/audience-poster.avif";
const fallback = "/video/v1/audience-poster.webp";

/**
 * Studio film. Always muted. Plays automatically only when the visitor allows motion;
 * otherwise it rests on the poster frame until they press Play. The labelled control
 * (WCAG 2.2.2) follows the video's real state, and if the file can't load the poster stays
 * and the control is removed.
 */
export function Reel({ eager = false }: { eager?: boolean }) {
  if (eager) preload(poster, { as: "image", type: "image/avif", fetchPriority: "high" });
  // The two-column intro never exceeds 600 CSS pixels per film.
  const compact = eager ? "(max-width: 767px), (min-width: 900px) and (max-resolution: 1dppx)" : "(max-width: 767px)";
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  const wantsPlay = useRef(true);

  useEffect(() => {
    const el = v.current;
    if (!el) return;
    // Reuse the cached poster request. Keep a still on older browsers without AVIF.
    const preview = new Image();
    preview.onerror = () => { el.poster = fallback; };
    preview.src = poster;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dataSaver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    wantsPlay.current = !motion.matches && !dataSaver;
    const phone = window.matchMedia("(max-width: 767px)");
    let inView = !("IntersectionObserver" in window);
    let visible = inView ? 1 : 0;
    let disposed = false;
    // On phones, finish the headline before starting the first automatic download.
    // A direct Play tap bypasses the wait, including on a partly visible film.
    const entrances = eager && phone.matches && wantsPlay.current
      ? el.closest(".intro")?.querySelector("h1")?.getAnimations?.({ subtree: true }) ?? []
      : [];
    let ready = entrances.length === 0;
    const sync = () => {
      if (inView && !document.hidden && wantsPlay.current) {
        if (eager && phone.matches && !el.currentTime && (!ready || visible < 0.5)) return;
        void el.play().catch(() => { /* The play control remains available. */ });
      } else {
        el.pause();
      }
    };
    const observer = inView ? null : new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio;
      inView = entry.isIntersecting;
      sync();
    }, { threshold: eager ? [0, 0.5] : 0 });
    observer?.observe(el);
    if (!ready) {
      void Promise.allSettled(entrances.map(animation => animation.finished)).then(() => {
        ready = true;
        if (!disposed) sync();
      });
    }
    document.addEventListener("visibilitychange", sync);
    const motionChanged = () => {
      if (motion.matches) wantsPlay.current = false;
      sync();
    };
    motion.addEventListener("change", motionChanged);
    sync();
    return () => {
      disposed = true;
      preview.onerror = null;
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", motionChanged);
      el.pause();
    };
  }, [eager]);

  const toggle = () => {
    const el = v.current;
    if (!el) return;
    wantsPlay.current = el.paused;
    if (el.paused) void el.play().catch(() => setPlaying(false));
    else el.pause();
  };

  return (
    <figure className="studio-film" aria-label="Cinmach Productions, Bahrain. Strategy identifies your audience and what sets your brand apart. Creative includes film, photography and live events. Growth connects websites and apps with campaigns that track leads and sales.">
      <div className="aperture">
        <video
          ref={v}
          className="aperture-video"
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        >
          <source media={compact} src="/video/v1/audience-720-av1.mp4" type='video/mp4; codecs="av01.0.04M.08"' />
          <source media={compact} src="/video/v1/audience-720.mp4" type="video/mp4" />
          <source src="/video/v1/audience-1080-av1.mp4" type='video/mp4; codecs="av01.0.05M.08"' />
          <source src="/video/v1/audience-1080.mp4" type="video/mp4" />
        </video>
        {!failed && (
          <button type="button" className="film-surface" onClick={toggle}
            data-cursor={playing ? "Pause" : "Play"} aria-label={playing ? "Pause film" : "Play film"} />
        )}
      </div>
    </figure>
  );
}
