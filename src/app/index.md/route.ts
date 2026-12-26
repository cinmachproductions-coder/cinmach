import { overview } from "@/lib/overview";

export const dynamic = "force-static";

export function GET() {
  return new Response(overview(), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
