"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

/**
 * Studio film. Always muted. Plays automatically only when the visitor allows motion;
 * otherwise it rests on the poster frame until they press Play. The labelled control
 * (WCAG 2.2.2) follows the video's real state, and if the file can't load the poster stays
 * and the control is removed.
 */
export function Reel() {
  const v = useRef<HTMLVideoElement>(null);
  const [seconds, setSeconds] = useState(0);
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
          poster="/video/audience-poster.jpg"
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          onTimeUpdate={e => setSeconds(e.currentTarget.currentTime)}
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onError={() => setFailed(true)}
        >
          <source media="(max-width: 767px)" src="/video/audience-720.mp4" type="video/mp4" />
          <source src="/video/audience-1080.mp4" type="video/mp4" />
        </video>
        {!failed && (
          <button type="button" className="film-surface" tabIndex={-1} onClick={toggle}
            data-cursor={playing ? "Pause" : "Play"} aria-label={playing ? "Pause film" : "Play film"} />
        )}
      </div>
      {!failed && (
        <input className="film-scrub" type="range" aria-label="Studio film position" min={0} max={24} step={0.1}
          value={seconds} aria-valuetext={`${Math.floor(seconds)} of 24 seconds`}
          style={{ backgroundSize: `${seconds / 24 * 100}% 2px, 100% 2px` }}
          onChange={e => {
            const next = e.currentTarget.valueAsNumber;
            if (v.current) v.current.currentTime = next;
            setSeconds(next);
          }}
        />
      )}
      <figcaption>
        <Link className="link-arrow" href="/services">Explore all 12 services <span aria-hidden="true">↗</span></Link>
        {!failed && <span className="film-time timecode" aria-hidden="true">00:{String(Math.floor(seconds)).padStart(2,"0")} / 00:24</span>}
        {!failed && (
          <button type="button" className="film-toggle" onClick={toggle} aria-label={playing ? "Pause studio film" : "Play studio film"}>
            {playing ? (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5l12 7-12 7z" /></svg>
            )}
            <span aria-hidden="true">{playing ? "Pause" : "Play"}</span>
          </button>
        )}
      </figcaption>
    </figure>
  );
}
