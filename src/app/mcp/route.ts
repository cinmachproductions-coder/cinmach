import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { serverInfo, tool } from "@/lib/agent";
import { overview } from "@/lib/overview";
import { site } from "@/content/site";

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  if (origin !== null && origin !== new URL(site.url).origin) {
    return new Response(null, { status: 403 });
  }
  // Stateless JSON responses only. No shared sessions or event streams.
  const server = new McpServer(serverInfo);
  server.registerTool(tool.name, {
    description: tool.description,
    annotations: { readOnlyHint: true, destructiveHint: false, openWorldHint: false },
  }, () => ({ content: [{ type: "text", text: overview() }] }));
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined, enableJsonResponse: true, maxRequestBodySize: 65536,
  });
  await server.connect(transport);
  try {
    return await transport.handleRequest(request);
  } finally {
    await server.close();
  }
}
