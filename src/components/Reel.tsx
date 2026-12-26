"use client";

import { useEffect, useRef, useState } from "react";
import { preload } from "react-dom";

const poster = "/video/v1/audience-poster.webp";

/**
 * Studio film. Always muted. Plays automatically only when the visitor allows motion;
 * otherwise it rests on the poster frame until they press Play. The labelled control
 * (WCAG 2.2.2) follows the video's real state, and if the file can't load the poster stays
 * and the control is removed.
 */
export function Reel({ eager = false }: { eager?: boolean }) {
  if (eager) preload(poster, { as: "image", fetchPriority: "high" });
  const v = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  const wantsPlay = useRef(true);

  useEffect(() => {
    const el = v.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const dataSaver = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
    wantsPlay.current = !motion.matches && !dataSaver;
    let inView = !("IntersectionObserver" in window);
    const sync = () => {
      if (inView && !document.hidden && wantsPlay.current) {
        void el.play().catch(() => { /* The play control remains available. */ });
      } else {
        el.pause();
      }
    };
    const observer = inView ? null : new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer?.observe(el);
    document.addEventListener("visibilitychange", sync);
    const motionChanged = () => {
      if (motion.matches) wantsPlay.current = false;
      sync();
    };
    motion.addEventListener("change", motionChanged);
    sync();
    return () => {
      observer?.disconnect();
      document.removeEventListener("visibilitychange", sync);
      motion.removeEventListener("change", motionChanged);
      el.pause();
    };
  }, []);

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
          <source media="(max-width: 767px)" src="/video/v1/audience-720-av1.mp4" type='video/mp4; codecs="av01.0.04M.08"' />
          <source media="(max-width: 767px)" src="/video/v1/audience-720.mp4" type="video/mp4" />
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
