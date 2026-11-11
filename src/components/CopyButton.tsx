"use client";

import { useState } from "react";

export function CopyButton({ text, label = "Copy", className = "copy-btn" }: { text: string; label?: string; className?: string }) {
  const [state, setState] = useState<"idle" | "ok" | "fail">("idle");
  const onClick = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState("ok");
    } catch {
      setState("fail");
    }
    setTimeout(() => setState("idle"), 1600);
  };
  return (
    <button type="button" className={className} onClick={onClick} aria-live="polite">
      {state === "ok" ? "Copied" : state === "fail" ? "Select & copy" : label}
    </button>
  );
}
