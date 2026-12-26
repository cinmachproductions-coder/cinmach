"use client";

import { StudioMotion } from "./StudioMotion";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

// Ease only the last fifth of a wheel step. Keep touch and fine trackpad input native.
function smoothWheel() {
  const motion = matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");
  let frame = 0;
  let target = 0;
  let lastY = 0;
  let start = 0;
  let tail = 0;
  function cancel() {
    cancelAnimationFrame(frame);
    frame = 0;
  }
  function tick(now: number) {
    frame = 0;
    if (window.scrollY !== lastY || !motion.matches) return;
    const remaining = Math.max(0, 1 - (now - start) / 140);
    window.scrollTo({ top: target - tail * remaining ** 3, behavior: "instant" });
    lastY = window.scrollY;
    if (remaining > 0 && Math.abs(target - lastY) > .5) frame = requestAnimationFrame(tick);
  }
  function wheel(e: WheelEvent) {
    const pending = frame && lastY === window.scrollY ? target - lastY : 0;
    cancel();
    if (!motion.matches || !e.cancelable || e.defaultPrevented || e.ctrlKey || e.metaKey ||
        e.shiftKey || e.altKey || e.deltaX || e.deltaMode !== WheelEvent.DOM_DELTA_PIXEL ||
        Math.abs(e.deltaY) < 40 || document.body.querySelector('[data-menu-open="true"],dialog[open]') ||
        (e.target instanceof Element && e.target.closest("textarea,select,input,[contenteditable],.cookie-banner,.sent pre"))) return;

    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - innerHeight;
    target = Math.min(max, Math.max(0, y + e.deltaY + (pending * e.deltaY > 0 ? pending : 0)));
    if (target === y) return;
    e.preventDefault();
    tail = (target - y) * .2;
    start = performance.now();
    tick(start);
  }
  window.addEventListener("wheel", wheel, { passive: false });
  window.addEventListener("pointerdown", cancel);
  window.addEventListener("keydown", cancel);
  return () => {
    cancel();
    window.removeEventListener("wheel", wheel);
    window.removeEventListener("pointerdown", cancel);
    window.removeEventListener("keydown", cancel);
  };
}

function assemblyPose(stage: number, read: number) {
  const frame = Math.round(stage === 0 ? 30 * read : stage === 1 ? 30 + 39 * read : 69 + 10 * Math.min(1, read * 3));
  return `${(frame % 10) * 100 / 9}% ${Math.floor(frame / 10) * 100 / 7}%`;
}

export function Effects() {
  const pathname = usePathname();
  const dial = useRef<HTMLDivElement>(null);
  const progress = useRef<HTMLDivElement>(null);
  const toTop = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const nav = document.getElementById("nav");
    const main = document.getElementById("main");
    if (!main) return;
    const cleanups: (() => void)[] = [];
    if (!reduce && matchMedia("(any-pointer: fine)").matches) cleanups.push(smoothWheel());

    // Reveal on scroll (only for elements below the fold, so nothing above it flashes)
    if (!reduce && "IntersectionObserver" in window) {
      const vh = window.innerHeight;
      const reveals = main.querySelectorAll<HTMLElement>(".stat, .svc-row, .faq-item, .cw");
      const els = Array.from(main.querySelectorAll<HTMLElement>(".rv, .mask, .stat, .svc-row, .faq-item, .cw"));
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
      const below = els.filter(el => el.getBoundingClientRect().top > vh * 0.95);
      // Finish reading geometry before changing reveal styles.
      reveals.forEach(el => el.classList.add("rv"));
      below.forEach((el) => {
        const sibs = el.parentElement ? Array.from(el.parentElement.children).filter((c) => c.classList.contains("rv") || c.classList.contains("mask")) : [];
        const i = sibs.indexOf(el);
        if (i > 0) el.style.transitionDelay = `${Math.min(i % 4, 3) * 35}ms`;
        el.classList.add("pre");
        io.observe(el);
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

    // Measure document positions on layout changes. Scroll frames only read scrollY.
    const acts = main.querySelector<HTMLElement>(".acts");
    const pin = acts?.querySelector<HTMLElement>(".act-pin");
    const sculpture = pin?.querySelector<HTMLElement>(".act-sculpture");
    const stackedStudio = sculpture && matchMedia("(max-width: 859px)");
    let lastPose = "";
    const chapterHeads = Array.from(main.querySelectorAll<HTMLElement>(".chapter-head"));
    const previous = chapterHeads.map(() => -1);
    if (sculpture && "IntersectionObserver" in window) {
      const near = new IntersectionObserver(entries => {
        if (!entries.some(entry => entry.isIntersecting)) return;
        sculpture.classList.add("ready");
        near.disconnect();
      }, { rootMargin: "450px 0px" });
      near.observe(sculpture);
      cleanups.push(() => near.disconnect());
    }
    const panels = Array.from(main.querySelectorAll<HTMLElement>(".act-panel"));
    const titles = pin?.querySelectorAll<HTMLElement>(".act-title");
    const jumps = pin?.querySelectorAll("a");
    const timeline = main.querySelector<HTMLElement>(".timeline");
    const stages = Array.from(main.querySelectorAll<HTMLElement>(".timeline-rail"));
    const darkSections = document.querySelectorAll<HTMLElement>("main section.dark, .footer-main.dark");
    let darkRanges: { start: number; end: number; footer: boolean }[] = [];
    const prevFill: number[] = [];
    let current = -1, lastRead = -1, frame = 0;
    let vh = 0, limit = 0, threshold = 0, pinHeight = 0;
    let positions: { top: number; height: number }[] = [];
    let ranges: { start: number; length: number }[] = [];
    let dirty = true;

    const measure = (y: number) => {
      vh = window.innerHeight;
      limit = Math.max(0, document.documentElement.scrollHeight - vh);
      const navEdge = nav ? nav.offsetTop + nav.offsetHeight : 0;
      darkRanges = Array.from(darkSections, section => {
        const box = section.getBoundingClientRect();
        const footer = section.classList.contains("footer-main");
        const start = box.top + y - navEdge;
        // A short footer may never reach the fixed header on tall screens.
        return { start: footer ? Math.min(start, limit - 48) : start, end: box.bottom + y - navEdge, footer };
      });
      if (pin) {
        const header = stackedStudio?.matches ? chapterHeads[0] : pin;
        pinHeight = header.offsetHeight;
        threshold = parseFloat(getComputedStyle(header).top) + (stackedStudio?.matches ? 0 : Math.min(pinHeight, 120) + 12);
        positions = panels.map(panel => {
          const box = panel.getBoundingClientRect();
          return { top: box.top + y, height: box.height };
        });
      }
      if (timeline && !reduce) {
        ranges = stages.map(rail => {
          const box = rail.getBoundingClientRect();
          return { start: box.top + y - vh * 0.56, length: Math.max(1, box.height) };
        });
      }
      dirty = false;
    };

    const clamp = (n: number) => Math.min(1, Math.max(0, n));
    const render = () => {
      frame = 0;
      const y = Math.max(0, window.scrollY);
      if (dirty) measure(y);
      nav?.classList.toggle("scrolled", y > 24);
      const dark = darkRanges.find(range => y >= range.start && y < range.end);
      nav?.classList.toggle("dark", !!dark);
      nav?.classList.toggle("over-footer", !!dark?.footer);
      toTop.current?.classList.toggle("on", y > vh);
      if (progress.current) progress.current.style.transform = `scaleX(${limit ? clamp(y / limit) : 0})`;
      if (dial.current && !reduce) {
        // Five teeth per repeating strip, one tooth per 36px scrolled.
        dial.current.style.transform = `translateY(${-(Math.min(limit, y) % 180) * 40 / 180}px)`;
      }
      if (stackedStudio?.matches && positions.length) {
        // Each mobile heading sticks only within its own article. The browser
        // handles the handoff, including reverse scrolling and fragment links.
        chapterHeads.forEach((head, i) => {
          const rect = positions[i];
          const read = clamp((y + threshold - rect.top) / Math.max(1, rect.height - pinHeight));
          if (read === previous[i]) return;
          previous[i] = read;
          head.style.setProperty("--read", String(read));
        });
      } else if (pin && positions.length && titles && jumps) {
        const at = y + threshold;
        let next = 0;
        while (next + 1 < positions.length && positions[next + 1].top <= at) next++;
        if (next !== current) {
          pin.dataset.direction = next < current ? "up" : "down";
          current = next;
          titles.forEach((title, i) => title.classList.toggle("is-active", i === next));
          jumps.forEach((jump, i) => {
            if (i === next) jump.setAttribute("aria-current", "location");
            else jump.removeAttribute("aria-current");
          });
        }
        const rect = positions[next];
        const length = rect.height - (next === positions.length - 1 ? pinHeight : 0);
        const read = clamp((at - rect.top) / Math.max(1, length));
        if (sculpture && !reduce) {
          // Ten columns by eight rows. Finish early in Growth so the mark holds.
          const pose = assemblyPose(next, read);
          if (pose !== lastPose) {
            sculpture.style.setProperty("--pose", pose);
            lastPose = pose;
          }
        }
        const chapter = next + read;
        if (chapter !== lastRead) {
          pin.style.setProperty("--read", String(read));
          if (sculpture) pin.style.setProperty("--total-read", String(chapter / positions.length));
          lastRead = chapter;
        }
      }
      ranges.forEach(({ start, length }, i) => {
        const amount = (y - start) / length;
        const fill = clamp(amount);
        if (fill === prevFill[i]) return;
        prevFill[i] = fill;
        const rail = stages[i];
        rail.style.setProperty("--fill", String(fill));
        rail.parentElement?.classList.toggle("upcoming", fill === 0);
        rail.parentElement?.classList.toggle("current", fill > 0 && fill < 1);
      });
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };
    const resize = () => { dirty = true; queue(); };
    acts?.classList.add("enhanced");
    const observer = new ResizeObserver(resize);
    observer.observe(document.body);
    observer.observe(main);
    darkSections.forEach(section => observer.observe(section));
    panels.forEach(panel => observer.observe(panel));
    if (pin) observer.observe(pin);
    chapterHeads.forEach(head => observer.observe(head));
    if (timeline) observer.observe(timeline);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", resize);
    render();
    cleanups.push(() => {
      observer.disconnect();
      acts?.classList.remove("enhanced");
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frame);
    });

    return () => cleanups.forEach((f) => f());
  }, [pathname]);

  return (
    <>
      <StudioMotion />
      <div className="camera-dial" aria-hidden="true">
        <div className="dial-window"><div className="dial-drum" ref={dial} /></div>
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
