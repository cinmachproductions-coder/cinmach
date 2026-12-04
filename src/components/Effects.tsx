"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Site-wide motion: scroll progress, hide-on-scroll nav, reveal-on-scroll,
 * counters, the statement word fill, ribbon parallax, magnetic buttons and the
 * custom cursor. Everything is skipped for users who prefer reduced motion,
 * and touch devices never get the cursor or magnetic effects.
 */
export function Effects() {
  const pathname = usePathname();
  const progress = useRef<HTMLDivElement>(null);
  const cursor = useRef<HTMLDivElement>(null);
  const toTop = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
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
      const safety = window.setTimeout(() => els.forEach((el) => el.classList.remove("pre")), 6000);
      cleanups.push(() => {
        io.disconnect();
        clearTimeout(safety);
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

    const onScroll = () => {
      const y = window.scrollY;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      const vh = window.innerHeight;
      if (nav) {
        nav.classList.toggle("scrolled", y > 24);
      }
      toTop.current?.classList.toggle("on", y > vh);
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
    onScroll();
    cleanups.push(() => {
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    });

    // Magnetic buttons + cursor labels (mouse only)
    if (!reduce && fine) {
      document.querySelectorAll<HTMLElement>(".magnetic").forEach((b) => {
        const move = (e: MouseEvent) => {
          const r = b.getBoundingClientRect();
          b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.16}px,${(e.clientY - r.top - r.height / 2) * 0.28}px)`;
        };
        const leave = () => (b.style.transform = "");
        b.addEventListener("mousemove", move);
        b.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          b.removeEventListener("mousemove", move);
          b.removeEventListener("mouseleave", leave);
          b.style.transform = "";
        });
      });
      const cur = cursor.current;
      if (cur) {
        main.querySelectorAll<HTMLElement>("[data-cursor]").forEach((el) => {
          const enter = () => {
            const b = cur.querySelector("b");
            if (b) b.textContent = el.dataset.cursor || "";
            cur.classList.add("big");
          };
          const leave = () => cur.classList.remove("big");
          el.addEventListener("mouseenter", enter);
          el.addEventListener("mouseleave", leave);
          cleanups.push(() => {
            el.removeEventListener("mouseenter", enter);
            el.removeEventListener("mouseleave", leave);
            cur.classList.remove("big");
          });
        });
      }
    }

    return () => cleanups.forEach((f) => f());
  }, [pathname]);

  // Cursor follow loop (mounted once)
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const cur = cursor.current;
    if (reduce || !fine || !cur) return;
    let cx = 0, cy = 0, tx = 0, ty = 0, raf = 0;
    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      cur.classList.add("on");
    };
    const out = () => cur.classList.remove("on");
    const loop = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cur.style.transform = `translate3d(${cx}px,${cy}px,0)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", out);
    raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseleave", out);
    };
  }, []);

  return (
    <>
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
      <div className="cursor" ref={cursor} aria-hidden="true">
        <b>View</b>
      </div>
    </>
  );
}
