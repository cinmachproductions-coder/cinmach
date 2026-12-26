"use client";

import { useEffect } from "react";
import { tool } from "@/lib/agent";

function register() {
  const definition = {
    ...tool,
    inputSchema: { type: "object", properties: {}, additionalProperties: false },
    annotations: { readOnlyHint: true },
    async execute() {
      const response = await fetch("/index.md", { credentials: "omit" });
      if (!response.ok || !response.headers.get("content-type")?.startsWith("text/markdown")) {
        throw new Error("Cinmach overview unavailable");
      }
      return response.text();
    },
  };
  type Context = {
    registerTool(entry: typeof definition, options: { signal: AbortSignal }): void;
    unregisterTool?(name: string): void;
  };
  const context = (navigator as Navigator & { modelContext?: Context }).modelContext;
  if (!context?.registerTool) return;
  const controller = new AbortController();
  try {
    context.registerTool(definition, { signal: controller.signal });
  } catch {
    // An experimental API mismatch must never interrupt site navigation.
    return;
  }
  return () => {
    if (context.unregisterTool) context.unregisterTool(tool.name);
    else controller.abort();
  };
}

export function WebTools() {
  useEffect(register, []);
  return null;
}
