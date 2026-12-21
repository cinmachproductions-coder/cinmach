"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

// Keep the document as the scroller so sticky sections and the timeline
// continue to follow the real page position.
function easeWheel() {
  let target = 0;
  let position = 0;
  let last = 0;
  let frame = 0;
  const cancel = () => {
    cancelAnimationFrame(frame);
    frame = 0;
  };
  const advance = (now: number) => {
    if (Math.abs(window.scrollY - position) > 1.5) return cancel();
    const dt = Math.min(64, Math.max(1, now - last));
    last = now;
    position += (target - position) * (1 - Math.exp(-dt / 115));
    if (Math.abs(target - position) < 0.6) position = target;
    window.scrollTo({ top: position, behavior: "instant" });
    frame = position === target ? 0 : requestAnimationFrame(advance);
  };
  const wheel = (event: WheelEvent) => {
    if (event.defaultPrevented || !event.cancelable || event.ctrlKey || event.metaKey ||
        event.shiftKey || !event.deltaY || Math.abs(event.deltaX) >= Math.abs(event.deltaY) ||
        document.querySelector("dialog[open]")) return cancel();

    // Let controls and nested scrolling regions handle their own input.
    for (const node of event.composedPath()) {
      if (node === document.body) break;
      if (!(node instanceof HTMLElement)) continue;
      if (node.matches("input,textarea,select,[contenteditable=true],[data-native-scroll]") ||
          (node.scrollHeight > node.clientHeight && /auto|scroll/.test(getComputedStyle(node).overflowY))) {
        return cancel();
      }
    }

    const unit = event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? innerHeight : 1;
    const delta = event.deltaY * unit;
    const max = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    if (!max) return;
    event.preventDefault();
    if (!frame || Math.abs(position - window.scrollY) > 1.5 || (target - position) * delta < 0) {
      position = target = window.scrollY;
      last = performance.now();
    }
    // Bound the travel still queued after a fast flick.
    const limit = Math.min(420, innerHeight * 0.55);
    const remaining = Math.max(-limit, Math.min(limit, target - position + delta * 0.64));
    target = Math.max(0, Math.min(max, position + remaining));
    if (!frame) frame = requestAnimationFrame(advance);
  };
  window.addEventListener("wheel", wheel, { passive: false });
  const interrupts = ["pointerdown", "keydown", "touchstart", "blur", "hashchange"];
  interrupts.forEach(type => window.addEventListener(type, cancel, { passive: true }));
  return () => {
    cancel();
    window.removeEventListener("wheel", wheel);
    interrupts.forEach(type => window.removeEventListener(type, cancel));
  };
}

function focusCursor(el: HTMLDivElement) {
  const label = el.querySelector("span")!;
  let x = 0, y = 0, left = 0, top = 0, frame = 0, last = 0;
  let visible = false;
  const hide = () => {
    visible = false;
    cancelAnimationFrame(frame);
    frame = 0;
    el.classList.remove("visible", "pressed");
    document.documentElement.classList.remove("studio-pointer");
  };
  const follow = (now: number) => {
    const ease = 1 - Math.exp(-Math.max(1, now - last) / 42);
    last = now;
    left += (x - left) * ease;
    top += (y - top) * ease;
    const done = Math.hypot(x - left, y - top) < 0.25;
    if (done) { left = x; top = y; }
    el.style.transform = `translate3d(${left}px,${top}px,0)`;
    frame = done ? 0 : requestAnimationFrame(follow);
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
      left = x;
      top = y;
      last = performance.now();
      follow(last);
      el.classList.add("visible");
      document.documentElement.classList.add("studio-pointer");
    }
    if (text) {
      el.classList.toggle("flip", x > innerWidth - 124);
      el.classList.toggle("above", y > innerHeight - 60);
    }
    if (!frame && (left !== x || top !== y)) frame = requestAnimationFrame(follow);
  };
  const move = (event: PointerEvent) => {
    if (event.pointerType !== "mouse") return hide();
    x = event.clientX;
    y = event.clientY;
    update(event.target as Element);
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
      const wheel = easeWheel();
      const pointer = focusCursor(cursor.current);
      stop = () => { wheel(); pointer(); };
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
