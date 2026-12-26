import { serverInfo, tool } from "@/lib/agent";
import { site } from "@/content/site";

export const dynamic = "force-static";

export function GET() {
  const endpoint = new URL("/mcp", site.url).href;
  return Response.json({
    name: serverInfo.name,
    version: "1.0",
    serverInfo,
    protocolVersion: "2025-11-25",
    description: tool.description,
    endpoint,
    transport: { type: "streamable-http", endpoint: "/mcp", url: endpoint },
    capabilities: { tools: { listChanged: true } },
    authentication: { required: false, schemes: [] },
  });
}
