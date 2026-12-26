// Run after next build with node --test tests/agents.mjs.
import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { setTimeout as delay } from "node:timers/promises";

test("homepage negotiation and read-only MCP discovery", { timeout: 60000 }, async t => {
  const socket = createServer().listen(0, "127.0.0.1");
  await once(socket, "listening");
  const { port } = socket.address();
  socket.close();
  await once(socket, "close");
  const base = `http://127.0.0.1:${port}`;
  const server = spawn(process.execPath, ["node_modules/next/dist/bin/next", "start", "-H", "127.0.0.1", "-p", String(port)], { stdio: "inherit" });
  t.after(() => { server.kill(); });
  for (let i = 0; i < 100; i++) {
    try { await fetch(base, { method: "HEAD" }); break; }
    catch { await delay(150); }
  }
  for (const accept of ["*/*", "text/markdown;q=0", "text/html, text/markdown;q=0.2"]) {
    const response = await fetch(base, { headers: { accept } });
    assert.match(response.headers.get("content-type"), /^text\/html/);
    assert.match(response.headers.get("link"), /<\/index.md>; rel="alternate"/);
    assert.match(response.headers.get("cache-control"), /private/);
    await response.text();
  }
  const md = await fetch(base, { headers: { accept: "text/markdown" } });
  assert.match(md.headers.get("content-type"), /^text\/markdown/);
  assert.match(md.headers.get("vary"), /\bAccept\b/i);
  const body = await md.text();
  assert.match(body, /^# Cinmach Productions/);
  const card = await (await fetch(base + "/.well-known/mcp/server-card.json")).json();
  const rpc = async (method, params) => {
    const response = await fetch(base + card.transport.endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json, text/event-stream" },
      body: JSON.stringify({ jsonrpc: "2.0", id: 1, method, params }),
    });
    assert.equal(response.status, 200);
    return (await response.json()).result;
  };
  const init = await rpc("initialize", { protocolVersion: card.protocolVersion, capabilities: {}, clientInfo: { name: "test", version: "1" } });
  assert.deepEqual(init.serverInfo, card.serverInfo);
  assert.deepEqual(init.capabilities, card.capabilities);
  const { tools } = await rpc("tools/list", {});
  assert.equal(tools.length, 1);
  assert.equal(tools[0].annotations.readOnlyHint, true);
  const result = await rpc("tools/call", { name: tools[0].name, arguments: {} });
  assert.equal(result.content[0].text, body);
});
