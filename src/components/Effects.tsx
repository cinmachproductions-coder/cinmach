"use client";

import { StudioMotion } from "./StudioMotion";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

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
      const below = els.filter(el => el.getBoundingClientRect().top > vh * 0.95);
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
    let lastPose = -1;
    const wheel = dial.current?.closest(".camera-dial");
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
    const flow = acts?.querySelector<HTMLElement>(".act-flow");
    const motion = matchMedia("screen and (max-width: 859px) and (prefers-reduced-motion: no-preference)");
    let slides: { start: number; overflow: number; exit: number }[] = [];
    let stride = 0, transition = 0, lastShift = -1;
    let settledAt = -Infinity, settledIndex = 0;
    const titles = pin?.querySelectorAll<HTMLElement>(".act-title");
    const jumps = pin?.querySelectorAll("a");
    const timeline = main.querySelector<HTMLElement>(".timeline");
    const stages = Array.from(main.querySelectorAll<HTMLElement>(".timeline-rail"));
    const vertical = matchMedia("(max-width: 759px)");
    const prevFill: number[] = [];
    let current = -1, lastRead = -1, frame = 0;
    let vh = 0, limit = 0, threshold = 0, pinHeight = 0;
    let positions: { top: number; height: number }[] = [];
    let ranges: { start: number; length: number }[] = [];
    let dirty = true;

    const measure = (y: number) => {
      vh = window.innerHeight;
      if (pin) {
        const sliding = !!sculpture && motion.matches;
        acts?.classList.toggle("sliding", sliding);
        pinHeight = pin.offsetHeight;
        const top = parseFloat(getComputedStyle(pin).top);
        slides = [];
        lastShift = -1;
        settledAt = -Infinity;
        if (sliding && flow && acts) {
          // Reserve vertical travel for reading each panel and sliding to its neighbour.
          // Taller panels reveal their last links before moving sideways.
          const start = acts.getBoundingClientRect().top + y + acts.clientTop - top;
          const height = flow.clientHeight;
          stride = flow.clientWidth + parseFloat(getComputedStyle(flow).columnGap);
          transition = Math.min(540, Math.max(300, stride * .83));
          const pause = Math.min(160, height * .24);
          let cursor = start;
          slides = panels.map((panel, i) => {
            const overflow = Math.max(0, panel.offsetHeight - height);
            const slide = { start: cursor, overflow, exit: cursor + overflow + pause };
            cursor = slide.exit + (i === panels.length - 1 ? 0 : transition);
            return slide;
          });
          acts.style.setProperty("--travel-y", (cursor - start) + "px");
          threshold = 0;
          positions = slides.map((slide, i) => {
            const entry = i ? slide.start - transition / 2 : start;
            const end = i === slides.length - 1 ? cursor : slide.exit + transition / 2;
            return { top: entry, height: end - entry };
          });
        } else {
          threshold = top + (stackedStudio?.matches ? pinHeight + 8 : Math.min(pinHeight, 120) + 12);
          positions = panels.map(panel => {
            const box = panel.getBoundingClientRect();
            return { top: box.top + y, height: box.height };
          });
        }
      }
      limit = Math.max(0, document.documentElement.scrollHeight - vh);
      if (timeline && !reduce) {
        const start = timeline.getBoundingClientRect().top + y - vh * 0.84;
        const length = vh * 0.56 / stages.length;
        ranges = stages.map((rail, i) => {
          if (!vertical.matches) return { start: start + length * i, length };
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
      toTop.current?.classList.toggle("on", y > vh);
      if (progress.current) progress.current.style.transform = `scaleX(${limit ? clamp(y / limit) : 0})`;
      if (dial.current && !reduce) {
        // Five teeth per repeating strip, one tooth per 36px scrolled.
        dial.current.style.transform = `translateY(${-(Math.min(limit, y) % 180) * 40 / 180}px)`;
      }
      if (pin && positions.length && titles && jumps) {
        if (slides.length && flow) {
          let shift = 0;
          slides.forEach(({ start, overflow, exit }, i) => {
            const t = clamp((y - exit) / transition);
            if (i < slides.length - 1) shift += t * t * (3 - 2 * t);
            if (overflow || lastShift === -1) {
              panels[i].style.setProperty("--slide-y", -Math.min(overflow, Math.max(0, y - start)) + "px");
            }
          });
          // Blend back into scroll tracking after a pause, without moving the page.
          const blend = clamp(Math.abs(y - settledAt) / 90);
          shift = settledIndex * (1 - blend) + shift * blend;
          if (shift !== lastShift) {
            flow.classList.remove("settling");
            flow.style.setProperty("--slide-x", -shift * stride + "px");
            lastShift = shift;
          }
        }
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
        const last = positions[positions.length - 1];
        if (sculpture) {
          wheel?.classList.toggle("reading-acts", !!stackedStudio?.matches &&
            y + vh / 2 >= positions[0].top - pinHeight && y + vh / 2 < last.top + last.height + (slides.length ? vh : 0));
        }
        const length = rect.height - (!slides.length && next === positions.length - 1 ? pinHeight : 0);
        const read = clamp((at - rect.top) / Math.max(1, length));
        if (sculpture && !reduce) {
          // Ten columns by eight rows. Finish early in Growth so the mark holds.
          const pose = Math.round(next === 0 ? 30 * read : next === 1 ? 30 + 39 * read : 69 + 10 * clamp(read * 3));
          if (pose !== lastPose) {
            sculpture.style.setProperty("--pose", `${(pose % 10) * 100 / 9}% ${Math.floor(pose / 10) * 100 / 7}%`);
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
    const alignChapter = () => {
      if (!stackedStudio?.matches) return;
      const i = panels.findIndex(panel => location.hash === "#" + panel.id);
      if (i < 0) return;
      if (slides[i]) window.scrollTo({ top: slides[i].start, behavior: "instant" });
      else panels[i].scrollIntoView({ behavior: "instant", block: "start" });
    };
    // Wait for the native gesture (including momentum) to finish. Only settle
    // inside a transition, never while the visitor is reading a tall panel.
    const settleChapter = () => {
      if (!motion.matches || dirty) return;
      const y = window.scrollY;
      for (let i = 1; i < slides.length; i++) {
        const left = slides[i - 1].exit;
        const right = slides[i].start;
        if (y <= left + 1 || y >= right - 1) continue;
        settledAt = y;
        settledIndex = y < (left + right) / 2 ? i - 1 : i;
        lastShift = settledIndex;
        flow?.classList.add("settling");
        flow?.style.setProperty("--slide-x", -lastShift * stride + "px");
        break;
      }
    };
    const focusLink = (event: FocusEvent) => {
      const link = event.target;
      if (!slides.length || !(link instanceof HTMLElement) || !link.matches(":focus-visible")) return;
      const i = panels.findIndex(panel => panel.contains(link));
      if (i < 0 || !flow) return;
      const box = link.getBoundingClientRect();
      const view = flow.getBoundingClientRect();
      const slide = slides[i];
      const offset = box.bottom - panels[i].getBoundingClientRect().top - view.height + 12;
      if (box.left < view.left || box.right > view.right || box.top < view.top || box.bottom > view.bottom) {
        window.scrollTo({ top: slide.start + Math.max(0, Math.min(offset, slide.overflow)), behavior: "instant" });
      }
    };
    const observer = new ResizeObserver(resize);
    observer.observe(document.body);
    observer.observe(main);
    panels.forEach(panel => observer.observe(panel));
    if (pin) observer.observe(pin);
    if (timeline) observer.observe(timeline);
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", resize);
    motion.addEventListener("change", resize);
    document.addEventListener("scrollend", settleChapter);
    window.addEventListener("hashchange", alignChapter);
    flow?.addEventListener("focusin", focusLink);
    render();
    const align = requestAnimationFrame(alignChapter);
    cleanups.push(() => {
      cancelAnimationFrame(align);
      motion.removeEventListener("change", resize);
      document.removeEventListener("scrollend", settleChapter);
      window.removeEventListener("hashchange", alignChapter);
      flow?.removeEventListener("focusin", focusLink);
      acts?.classList.remove("sliding");
      observer.disconnect();
      wheel?.classList.remove("reading-acts");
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
