"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

function focusCursor(el: HTMLDivElement) {
  const label = el.querySelector("span")!;
  let x = 0, y = 0, frame = 0;
  let target: Element | null = null;
  let visible = false;
  const hide = () => {
    visible = false;
    cancelAnimationFrame(frame);
    frame = 0;
    el.classList.remove("visible", "pressed");
    document.documentElement.classList.remove("studio-pointer");
  };
  const update = (node: Element | null) => {
    if (!node || node.closest("dialog,input,select,textarea,[contenteditable=true],button:disabled")) return hide();
    const action = node.closest<HTMLElement>("a[href],button,[role=button],summary,label,[data-cursor]");
    const text = action?.dataset.cursor || "";
    const mode = text ? "media" : action ? "link" : "idle";
    if (el.dataset.mode !== mode) el.dataset.mode = mode;
    if (label.textContent !== text) {
      label.textContent = text;
      label.dataset.action = text;
    }
    if (!visible) {
      visible = true;
      el.classList.add("visible");
      document.documentElement.classList.add("studio-pointer");
    }
    if (text) {
      el.classList.toggle("flip", x > innerWidth - 124);
      el.classList.toggle("above", y > innerHeight - 60);
    }
    el.style.transform = `translate3d(${x}px,${y}px,0)`;
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return hide();
    x = event.clientX;
    y = event.clientY;
    target = event.target as Element;
    if (!frame) frame = requestAnimationFrame(() => {
      frame = 0;
      update(target);
    });
  };
  const press = () => el.classList.add("pressed");
  const release = () => {
    el.classList.remove("pressed");
    if (visible) update(document.elementFromPoint(x, y));
  };
  const events = new AbortController();
  const options = { signal: events.signal, passive: true };
  document.addEventListener("pointermove", move, options);
  document.addEventListener("pointerover", move, options);
  document.addEventListener("pointerdown", press, options);
  document.addEventListener("pointerup", release, options);
  document.addEventListener("play", release, { ...options, capture: true });
  document.addEventListener("pause", release, { ...options, capture: true });
  const observer = new MutationObserver(release);
  document.querySelectorAll(".film-surface").forEach(button =>
    observer.observe(button, { attributes: true, attributeFilter: ["data-cursor"] })
  );
  document.documentElement.addEventListener("pointerleave", hide, options);
  window.addEventListener("blur", hide, options);
  document.addEventListener("keydown", hide, options);
  return () => { observer.disconnect(); events.abort(); hide(); };
}

export function StudioMotion() {
  const cursor = useRef<HTMLDivElement>(null);
  const path = usePathname();
  useEffect(() => {
    const media = matchMedia("(hover:hover) and (pointer:fine) and (prefers-reduced-motion:no-preference) and (forced-colors:none)");
    let stop: (() => void) | undefined;
    const configure = () => {
      stop?.();
      if (!media.matches || !cursor.current) return;
      stop = focusCursor(cursor.current);
    };
    configure();
    media.addEventListener("change", configure);
    return () => { media.removeEventListener("change", configure); stop?.(); };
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
