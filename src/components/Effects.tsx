"use client";

import { StudioMotion } from "./StudioMotion";
import { useDialSound } from "./useDialSound";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

export function Effects() {
  const pathname = usePathname();
  const { enabled, toggle, tick } = useDialSound();
  const dial = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const toTop = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = document.getElementById("nav");
    const main = document.getElementById("main");
    if (!main) return;
    const cleanups: (() => void)[] = [];

    // Reveal on scroll (only for elements below the fold, so nothing above it flashes)
    if (!reduce && "IntersectionObserver" in window) {
      const vh = window.innerHeight;
      main.querySelectorAll<HTMLElement>(".stat, .svc-row, .faq-item, .cw").forEach((el) => el.classList.add("rv"));
      const els = Array.from(main.querySelectorAll<HTMLElement>(".rv, .mask"));
      const timers: number[] = [];
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              const el = e.target as HTMLElement;
              el.classList.remove("pre");
              io.unobserve(el);
              timers.push(window.setTimeout(() => (el.style.transitionDelay = ""), 1400));
            }
          });
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      els.forEach((el) => {
        if (el.getBoundingClientRect().top > vh * 0.95) {
          const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.classList.contains("rv") || c.classList.contains("mask")) : [];
          const i = sibs.indexOf(el);
          if (i > 0) el.style.transitionDelay = `${Math.min(i % 4, 3) * 80}ms`;
          el.classList.add("pre");
          io.observe(el);
        }
      });
      cleanups.push(() => timers.forEach(clearTimeout));
      const revealFocus = (event: FocusEvent) => {
        if (!(event.target instanceof HTMLElement)) return;
        event.target.closest(".pre")?.classList.remove("pre");
        event.target.querySelectorAll(".pre").forEach(el => el.classList.remove("pre"));
      };
      main.addEventListener("focusin", revealFocus);
      cleanups.push(() => {
        io.disconnect();
        main.removeEventListener("focusin", revealFocus);
        els.forEach((el) => el.classList.remove("pre"));
      });
    }

    // Count-up stats
    if (!reduce && "IntersectionObserver" in window) {
      main.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        const suffix = el.querySelector("em")?.outerHTML ?? "";
        let raf = 0;
        const o = new IntersectionObserver((es) => {
          if (!es[0].isIntersecting) return;
          o.disconnect();
          let t0 = 0;
          const step = (t: number) => {
            if (!t0) t0 = t;
            let p = Math.min(1, (t - t0) / 1400);
            p = 1 - Math.pow(1 - p, 3);
            el.innerHTML = Math.round(end * p) + suffix;
            if (p < 1) raf = requestAnimationFrame(step);
          };
          raf = requestAnimationFrame(step);
        });
        o.observe(el);
        cleanups.push(() => {
          o.disconnect();
          cancelAnimationFrame(raf);
          el.innerHTML = end + suffix;
        });
      });
    }

    // Scroll-driven effects
    let ticking = false;
    const statement = main.querySelector<HTMLElement>("[data-fill]");
    const words = statement ? Array.from(statement.querySelectorAll<HTMLElement>(".w")) : [];
    const ribbons = Array.from(main.querySelectorAll<HTMLElement>("[data-ribbon]"));

    // Read positions in the same frame as the page progress indicator.
    const acts = main.querySelector<HTMLElement>(".acts");
    const pin = acts?.querySelector<HTMLElement>(".act-pin");
    const panels = Array.from(main.querySelectorAll<HTMLElement>(".act-panel"));
    const titles = pin?.querySelectorAll<HTMLElement>(".act-title");
    const jumps = pin?.querySelectorAll("a");
    let current = -1;
    const syncActs = () => {
      if (!acts || !pin || !titles || !jumps || !panels.length) return;
      const bounds = pin.getBoundingClientRect();
      const threshold = bounds.top + Math.min(bounds.height, 120) + 12;
      const positions = panels.map(panel => panel.getBoundingClientRect());
      let next = 0;
      positions.forEach((rect, i) => { if (rect.top <= threshold) next = i; });
      if (current !== next) {
        pin.dataset.direction = next < current ? "up" : "down";
        current = next;
        titles.forEach((title, i) => title.classList.toggle("is-active", i === next));
        jumps.forEach((jump, i) => {
          if (i === next) jump.setAttribute("aria-current", "location");
          else jump.removeAttribute("aria-current");
        });
      }
      const rect = positions[next];
      const progress = Math.max(0, Math.min(1, (threshold - rect.top) / Math.max(1, rect.height - (next === panels.length - 1 ? bounds.height : 0))));
      pin.style.setProperty("--read", String(progress));
    };

    const timeline = main.querySelector<HTMLElement>(".timeline");
    const stages = Array.from(main.querySelectorAll<HTMLElement>(".timeline-rail"));
    const vertical = window.matchMedia("(max-width: 759px)");
    const syncTimeline = (vh: number) => {
      if (!timeline || reduce) return;
      const { top } = timeline.getBoundingClientRect();
      // On phones the fill follows the actual height of each text block.
      const portions = vertical.matches
        ? stages.map(rail => {
            const box = rail.getBoundingClientRect();
            return (vh * 0.56 - box.top) / box.height;
          })
        : stages.map((_, i) => ((vh * 0.84 - top) / (vh * 0.56)) * stages.length - i);
      stages.forEach((rail, i) => {
        const amount = portions[i];
        rail.style.setProperty("--fill", String(Math.max(0, Math.min(1, amount))));
        rail.parentElement?.classList.toggle("upcoming", amount < 0);
        rail.parentElement?.classList.toggle("current", amount >= 0 && amount < 1);
      });
    };

    let detent: number | undefined;
    const onScroll = () => {
      syncActs();
      syncTimeline(window.innerHeight);
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const vh = window.innerHeight;
      if (nav) {
        nav.classList.toggle("scrolled", y > 24);
      }
      toTop.current?.classList.toggle("on", y > vh);
      // A quarter turn per 360px of actual page travel, including reverse scrolling.
      if (dial.current && !reduce) {
        const angle = Math.max(0, Math.min(h, y)) / 4;
        dial.current.style.transform = `rotateX(${angle}deg)`;
        const next = Math.round(angle / 9);
        if (detent !== undefined && next !== detent && dial.current.getClientRects().length) tick();
        detent = next;
      }
      if (progress.current) progress.current.style.transform = `scaleX(${h > 0 ? y / h : 0})`;
      if (statement) {
        const r = statement.getBoundingClientRect();
        const p = (vh * 0.85 - r.top) / (r.height + vh * 0.35);
        const n = Math.round(Math.max(0, Math.min(1, p)) * words.length);
        words.forEach((w, i) => w.classList.toggle("on", reduce || i < n));
      }
      if (!reduce) {
        ribbons.forEach((t) => {
          const r = (t.parentElement as HTMLElement).getBoundingClientRect();
          const q = Math.max(0, Math.min(1, (vh - r.top) / (vh + r.height)));
          t.style.transform = `translateX(${-q * Math.max(0, t.scrollWidth * 0.45 - window.innerWidth * 0.2)}px)`;
        });
      }
      ticking = false;
    };
    const queue = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    if (acts || timeline) {
      acts?.classList.add("enhanced");
      const observer = new ResizeObserver(queue);
      if (acts) observer.observe(acts);
      if (timeline) observer.observe(timeline);
      observer.observe(main);
      cleanups.push(() => {
        observer.disconnect();
        acts?.classList.remove("enhanced");
      });
    }
    onScroll();
    cleanups.push(() => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    });

    return () => cleanups.forEach((f) => f());
  }, [pathname, tick]);

  return (
    <>
      <StudioMotion />
      <div className="camera-dial">
        <button type="button" className="dial-audio" onClick={toggle} aria-pressed={enabled}
          aria-label="Camera wheel sound" title={enabled ? "Mute wheel sound" : "Enable wheel sound"}>
          <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M2 8h3l4-4v12l-4-4H2z" />
            <path d={enabled ? "M12 7q3 3 0 6M15 4q5 6 0 12" : "m13 8 4 4m0-4-4 4"} />
          </svg>
        </button>
        <div className="dial-window">
          <div className="dial-drum" ref={dial}>
            {Array.from({ length: 40 }, (_, i) => (
              <i key={i} style={{ transform: `rotateX(${i * 9}deg) translateZ(52px)` }} />
            ))}
          </div>
        </div>
      </div>
      <div className="scroll-progress" ref={progress} aria-hidden="true" />
      <button
        type="button"
        className="to-top"
        ref={toTop}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6" /></svg>
      </button>
    </>
  );
}
