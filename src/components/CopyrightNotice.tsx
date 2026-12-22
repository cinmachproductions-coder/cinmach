"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

/** Replaces the right-click menu and image dragging with a copyright notice. Form fields keep their menu for paste. */
export function CopyrightNotice() {
  const [count, setCount] = useState(0);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const block = (e: Event) => {
      if (!(e.target instanceof Element)) return;
      if (e.type === "dragstart" ? !e.target.closest("img,a:has(img)") : e.target.closest("input,textarea,select")) return;
      e.preventDefault();
      setCount((n) => n + 1);
    };
    document.addEventListener("contextmenu", block);
    document.addEventListener("dragstart", block);
    return () => {
      document.removeEventListener("contextmenu", block);
      document.removeEventListener("dragstart", block);
    };
  }, []);

  useEffect(() => {
    if (!count) return;
    // A popover sits above open dialogs; older browsers fall back to the fixed box.
    box.current?.showPopover?.();
    const timer = setTimeout(() => setCount(0), 4000);
    return () => clearTimeout(timer);
  }, [count]);

  if (!count) return null;
  return (
    <div key={count} ref={box} popover="manual" role="alert" className="copyright-notice">
      <b>This content is protected by our copyright.</b>
      <span>© {new Date().getFullYear()} {site.name}. Please don’t copy or download it without permission.</span>
    </div>
  );
}
