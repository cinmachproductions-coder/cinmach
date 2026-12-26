import { overview } from "@/lib/overview";
import { NextResponse, type NextRequest } from "next/server";

// Require explicit Markdown. Browser navigation, wildcard and RSC requests keep HTML routing.
function prefersMarkdown(accept: string) {
  let markdown = 0, html = 0;
  for (const item of accept.toLowerCase().split(",")) {
    const [type, ...params] = item.trim().split(/\s*;\s*/);
    const q = Number(params.find(p => p.startsWith("q="))?.slice(2) ?? 1);
    if (!(q > 0 && q <= 1)) continue;
    if (type === "text/markdown") markdown = Math.max(markdown, q);
    if (type === "text/html") html = Math.max(html, q);
  }
  return markdown > 0 && markdown >= html;
}

export function proxy(request: NextRequest) {
  const markdown = ["GET", "HEAD"].includes(request.method) && !request.headers.has("rsc") &&
    prefersMarkdown(request.headers.get("accept") || "");
  const response = markdown ? new NextResponse(overview(), {
    headers: { "Content-Type": "text/markdown; charset=utf-8", "Cache-Control": "private, no-store" },
  }) : NextResponse.next();
  response.headers.set("Vary", "Accept");
  // Next replaces Vary on HTML pages. Keep shared caches from serving HTML to Markdown clients.
  if (!markdown) response.headers.set("Cache-Control", "private, no-cache, must-revalidate");
  response.headers.append("Link", '</index.md>; rel="alternate"; type="text/markdown", </llms.txt>; rel="describedby"; type="text/plain"');
  return response;
}

export const config = { matcher: "/" };
